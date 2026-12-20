"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handler;
require("reflect-metadata");
require("@nestjs/platform-express");
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const platform_express_1 = require("@nestjs/platform-express");
const helmet_1 = __importDefault(require("helmet"));
const app_module_1 = require("./app.module");
let cachedServer = null;
async function bootstrapServer() {
    if (cachedServer) {
        return cachedServer;
    }
    const app = await core_1.NestFactory.create(app_module_1.AppModule, new platform_express_1.ExpressAdapter());
    app.use((0, helmet_1.default)());
    const corsOrigin = process.env.CORS_ORIGIN
        ?.split(',')
        .map((o) => o.trim())
        .filter(Boolean);
    app.enableCors({
        origin: corsOrigin && corsOrigin.length > 0 ? corsOrigin : 'http://localhost:5173',
    });
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true }));
    await app.init();
    cachedServer = app.getHttpAdapter().getInstance();
    return cachedServer;
}
async function handler(req, res) {
    const server = await bootstrapServer();
    return server(req, res);
}
//# sourceMappingURL=vercel.js.map