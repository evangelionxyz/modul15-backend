import 'reflect-metadata';
import '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import helmet from 'helmet';
import { AppModule } from './app.module';

let cachedServer: ((req: unknown, res: unknown) => void) | null = null;

async function bootstrapServer() {
  if (cachedServer) {
    return cachedServer;
  }

  const app = await NestFactory.create(AppModule, new ExpressAdapter());
  app.use(helmet());

  // Beberapa origin dapat dipisah koma.
  const corsOrigin = process.env.CORS_ORIGIN
    ?.split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  app.enableCors({
    origin: corsOrigin && corsOrigin.length > 0 ? corsOrigin : 'http://localhost:5173',
  });

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  await app.init();
  cachedServer = app.getHttpAdapter().getInstance();
  return cachedServer!;
}

export default async function handler(req: unknown, res: unknown) {
  const server = await bootstrapServer();
  return server(req, res);
}
