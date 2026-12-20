import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from './db.service';

@Controller()
export class AppController {
  constructor(private readonly db: DatabaseService) {}

  @Get()
  getRoot() {
    return {
      status: 'ok',
      message: 'Backend Modul 15 berjalan dengan baik',
      environment: process.env.NODE_ENV ?? 'development',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('health')
  async getHealth() {
    const db = await this.db.checkHealth();
    return {
      status: 'ok',
      database: db.status,
      ...(db.error ? { dbError: db.error } : {}),
      uptime: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
    };
  }
}
