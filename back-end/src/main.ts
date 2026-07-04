import { EnvService } from "@/common/env/env.service";
import { Logger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import {
  FastifyAdapter,
  type NestFastifyApplication,
} from "@nestjs/platform-fastify";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module";

const logger = new Logger("Bootstrap");

function logStartupBanner(options: {
  port: number;
  corsOrigin: string;
  nodeEnv: string;
}) {
  const { port, corsOrigin, nodeEnv } = options;
  const baseUrl = `http://localhost:${port}`;
  const docsUrl = `${baseUrl}/api/docs`;

  const bold = (text: string) => `\x1b[1m${text}\x1b[0m`;
  const dim = (text: string) => `\x1b[2m${text}\x1b[0m`;
  const green = (text: string) => `\x1b[32m${text}\x1b[0m`;
  const cyan = (text: string) => `\x1b[36m${text}\x1b[0m`;

  const innerWidth = 48;

  const stripAnsi = (text: string) => text.replace(/\x1b\[[0-9;]*m/g, "");

  const visibleLength = (text: string) => stripAnsi(text).length;

  const padLine = (text: string) => {
    const padding = innerWidth - visibleLength(text);
    return padding > 0 ? text + " ".repeat(padding) : text;
  };

  const centerLine = (text: string) => {
    const padding = innerWidth - visibleLength(text);
    const left = Math.floor(padding / 2);
    const right = padding - left;
    return " ".repeat(left) + text + " ".repeat(right);
  };

  const horizontal = (left: string, right: string) =>
    `  ${left}${"─".repeat(innerWidth + 2)}${right}`;

  const row = (content: string) => `  │ ${padLine(content)} │`;

  const lines = [
    horizontal("╭", "╮"),
    row(centerLine(bold("Finance Control API"))),
    row(centerLine(dim(`${nodeEnv} · NestJS + Fastify`))),
    horizontal("├", "┤"),
    row(`${green("▸")} ${bold("Server")}    ${cyan(baseUrl)}`),
    row(`${green("▸")} ${bold("Swagger")}   ${cyan(docsUrl)}`),
    row(`${green("▸")} ${bold("CORS")}      ${dim(corsOrigin)}`),
    horizontal("╰", "╯"),
  ];

  console.log(`\n${lines.join("\n")}\n`);
}

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
    { logger: ["error", "warn", "log", "debug"] },
  );

  const env = app.get(EnvService);
  const port = env.get("APP_PORT");
  const corsOrigin = env.get("CORS_ORIGIN");

  app.enableCors({
    origin:
      corsOrigin === "*" ? "*" : corsOrigin.split(",").map((o) => o.trim()),
    credentials: corsOrigin !== "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  });

  const swaggerConfig = new DocumentBuilder()
    .setTitle("Finance Control API")
    .setDescription("API de controle financeiro — agent-native architecture")
    .setVersion("1.0")
    .build();

  SwaggerModule.setup(
    "api/docs",
    app,
    SwaggerModule.createDocument(app, swaggerConfig),
  );

  await app.listen(port, "0.0.0.0");

  logStartupBanner({
    port,
    corsOrigin,
    nodeEnv: env.get("NODE_ENV"),
  });
}

bootstrap().catch((err) => {
  logger.error(err);
  process.exit(1);
});
