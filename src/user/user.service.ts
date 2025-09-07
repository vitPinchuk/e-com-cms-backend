import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/prisma.service'
import { hash } from 'argon2'
import { AuthDto } from 'src/auth/dto/auth.dto'

@Injectable()
export class UserService {
    constructor(private readonly prisma: PrismaService) {}

    async getById(id: String) {
        const user = await this.prisma.user.findUnique({
            where: {
                // @ts-ignore
                id,
            },
            include: {
                stores: true,
                favorites: true,
                orders: true,
            },
        })

        return user
    }

    async getByEmail(email: String) {
        const user = await this.prisma.user.findUnique({
            where: {
                // @ts-ignore
                email,
            },
            include: {
                stores: true,
                favorites: true,
                orders: true,
            },
        })

        return user
    }

    async toggleFavorite(productId: string, userId: string) {
        const user = await this.getById(userId)

        // @ts-ignore
        const isExist = user.favorites.some(product => product.id === productId)

        await this.prisma.user.update({
            where: {
                id: userId,
            },
            data: {
                favorites: {
                    [isExist ? 'disconnect' : 'connect']: {
                        id: productId,
                    },
                },
            },
        })

        return true
    }

    async create(dto: AuthDto) {
        const user = {
            email: dto.email,
            name: dto.name,
            password: await hash(dto.password),
        }

        return this.prisma.user.create({
            // @ts-ignore
            data: user,
        })
    }
}
