import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsDateString, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateMemoDto {
    @ApiProperty({
        example: '회의 메모',
        description: 'Memo title',
    })
    @IsString()
    @IsNotEmpty()
    title!: string;

    @ApiPropertyOptional({
        example: '오늘 회의에서 나온 액션 아이템 정리',
        description: 'Memo content',
    })
    @IsString()
    @IsOptional()
    content?: string;

    @ApiProperty({
        example: '2026-06-30T12:00:00Z',
        description: 'Memo date',
    })
    @IsDateString()
    @IsOptional()
    date?: string;
}