import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateMemoDto } from './dto/create-memo.dto';
import { UpdateMemoDto } from './dto/update-memo.dto';

@Injectable()
export class MemosService {
    constructor(private readonly prismaService: PrismaService) {}

    async createMemo(userId: string, dto: CreateMemoDto) {
        return this.prismaService.memo.create({
            data: {
                userId,
                title: dto.title,
                content: dto.content,
                date: dto.date ? new Date(dto.date) : new Date(),
            },
        });
    }

    async findAll(userId: string) {
        return this.prismaService.memo.findMany({
            where: {
                userId,
                deletedAt: null,
            },
            orderBy: {
                date: 'desc',
            },
        });
    }

    async findOne(userId: string, memoId: string) {
        const memo = await this.prismaService.memo.findFirst({
            where: {
                id: memoId,
                userId,
                deletedAt: null,
            },
        });

        if (!memo) {
            throw new NotFoundException('Memo not found');
        }

        return memo;
    }

    async updateMemo(userId: string, memoId: string, dto: UpdateMemoDto) {
        await this.findOne(userId, memoId);

        return this.prismaService.memo.update({
            where: {
                id: memoId,
            },
            data: {
                title: dto.title,
                content: dto.content,
                date: dto.date ? new Date(dto.date) : undefined,
            },
        });
    }

    async deleteMemo(userId: string, memoId: string) {
        await this.findOne(userId, memoId);

        return this.prismaService.memo.update({
            where: {
                id: memoId,
            },
            data: {
                deletedAt: new Date(),
            },
        });
    }

}
