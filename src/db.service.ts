import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class DatabaseService extends PrismaClient implements OnModuleDestroy {
  private seeded = false;

  async ensureSeeded(): Promise<void> {
    if (this.seeded) return;
    const count = await this.item.count();
    if (count === 0) {
      await this.item.createMany({
        data: [
          { title: 'Cek konfigurasi CORS_ORIGIN dan PORT' },
          { title: 'Deploy backend NestJS ke Vercel' },
          { title: 'Koneksi PostgreSQL Neon dengan Prisma berhasil' },
        ],
      });
    }
    this.seeded = true;
  }

  async checkHealth(): Promise<{ status: string; error?: string }> {
    if (!process.env.DATABASE_URL) {
      return { status: 'not_configured' };
    }

    try {
      await this.$queryRaw`SELECT 1`;
      return { status: 'connected' };
    } catch (err) {
      return {
        status: 'disconnected',
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
