import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateItemDto } from './items.dto';

interface Item {
  id: number;
  title: string;
  createdAt: string;
}

let nextId = 4;

const items: Item[] = [
  { id: 1, title: 'Cek konfigurasi CORS_ORIGIN dan PORT', createdAt: new Date().toISOString() },
  { id: 2, title: 'Deploy backend NestJS ke Render', createdAt: new Date().toISOString() },
  { id: 3, title: 'Deploy frontend Vite React ke Vercel', createdAt: new Date().toISOString() },
];

@Controller('items')
export class ItemsController {
  @Get()
  findAll(): Item[] {
    return items;
  }

  @Post()
  create(@Body() dto: CreateItemDto): Item {
    const newItem: Item = {
      id: nextId++,
      title: dto.title.trim(),
      createdAt: new Date().toISOString(),
    };
    items.unshift(newItem);
    return newItem;
  }
}
