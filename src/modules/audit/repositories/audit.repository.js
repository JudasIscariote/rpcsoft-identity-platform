import { prisma } from '../../../database/prisma.js';

export class AuthRepository {
    async findUserByEmail(email) {
        return prisma.user.findUnique({
            where: {
                email,
            },
        });
    }
}