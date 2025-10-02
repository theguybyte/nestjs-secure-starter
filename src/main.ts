import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import helmet from 'helmet';
import hpp from 'hpp';
import cookieParser from 'cookie-parser';
import compression from 'compression'; //gzip Brotli
import { ValidationPipe } from '@nestjs/common';
import { json, urlencoded } from 'express'; // BOTH ARE THE PAYLOAD: json --> application/json (headers) urlencoded --> application/x-www-form-urnencoded

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // const app = await NestFactory.create(AppModule, { bodyParser: false });

  app.use(helmet());
  //CSP, COOP, CORP, COEP, HSTS, see more in README.md Helmet

  app.use(hpp());
  app.use(json({ limit: '100kb' }));
  app.use(urlencoded({ extended: true, limit: '100kb' }));

  app.use(cookieParser());

  app.use(compression());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties not in DTO
      forbidNonWhitelisted: true, // Throw error if extra properties are present (bad request)
      transform: true, // Transform payloads to DTO instances
      transformOptions: {
        enableImplicitConversion: true, // Allow automatic type conversion (e.g., string → number)
      },
    }),
  );

  app.enableCors({
    origin: (
      origin: string | undefined,
      cb: (err: Error | null, allow?: boolean) => void,
    ) => {
      console.log(origin);
      if (!origin) return cb(null, true);
      const ALLOW_LIST = (process.env.CORS_ORIGIN || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      cb(null, ALLOW_LIST.includes(origin));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);
  console.log(`API running at ${PORT}`);
}

// Handle the promise returned by bootstrap
bootstrap().catch((err) => {
  console.error('Failed to start application', err);
  process.exit(1);
});
