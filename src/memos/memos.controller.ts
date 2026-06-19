import { Body, Controller, Delete, Get, Param, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { MemosService } from './memos.service';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CreateMemoDto } from './dto/create-memo.dto';
import { UpdateMemoDto } from './dto/update-memo.dto';

@ApiTags('Memos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('memos')
export class MemosController {
  constructor(private readonly memosService: MemosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new memo' })
  async createMemo(@Request() req, @Body() dto : CreateMemoDto) {
    return this.memosService.createMemo(req.user.userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all memos for the authenticated user' })
  findAll(@Request() req) {
    return this.memosService.findAll(req.user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific memo by ID for the authenticated user' })
  findOne(@Request() req, @Param('id') id: string) {
    return this.memosService.findOne(req.user.userId, id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a specific memo by ID for the authenticated user' })
  update(@Request() req, @Param('id') id: string, @Body() dto: UpdateMemoDto) {
    return this.memosService.updateMemo(req.user.userId, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a specific memo by ID for the authenticated user' })
  delete(@Request() req, @Param('id') id: string) {
    return this.memosService.deleteMemo(req.user.userId, id);
  }

}
