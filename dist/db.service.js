"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
let DatabaseService = class DatabaseService extends client_1.PrismaClient {
    constructor() {
        super(...arguments);
        this.seeded = false;
    }
    async ensureSeeded() {
        if (this.seeded)
            return;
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
    async checkHealth() {
        if (!process.env.DATABASE_URL) {
            return { status: 'not_configured' };
        }
        try {
            await this.$queryRaw `SELECT 1`;
            return { status: 'connected' };
        }
        catch (err) {
            return {
                status: 'disconnected',
                error: err instanceof Error ? err.message : String(err),
            };
        }
    }
    async onModuleDestroy() {
        await this.$disconnect();
    }
};
exports.DatabaseService = DatabaseService;
exports.DatabaseService = DatabaseService = __decorate([
    (0, common_1.Injectable)()
], DatabaseService);
//# sourceMappingURL=db.service.js.map