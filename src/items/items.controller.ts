import { Body, Controller, Get, Post } from '@nestjs/common';
import { DatabaseService } from '../db.service';
import { CreateItemDto } from './items.dto';

interface ItemResponse {
  id: number;
  title: string;
  createdAt: string;
}

@Controller('items')
export class ItemsController {
  constructor(private readonly db: DatabaseService) {}

  @Get()
  async findAll(): Promise<ItemResponse[]> {
    await this.db.ensureSeeded();
    const rows = await this.db.item.findMany({
      orderBy: { id: 'desc' },
    });
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      createdAt: row.createdAt.toISOString(),
    }));
  }

  @Post()
  async create(@Body() dto: CreateItemDto): Promise<ItemResponse> {
    const row = await this.db.item.create({
      data: { title: dto.title.trim() },
    });
    return {
      id: row.id,
      title: row.title,
      createdAt: row.createdAt.toISOString(),
    };
  }
}
