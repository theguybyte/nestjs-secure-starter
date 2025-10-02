import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; // For environment variables
import * as Joi from 'joi'; // For environment variable validation
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Makes ConfigModule available globally
      validationSchema: Joi.object({
        NODE_ENV: Joi.string()
          .valid('development', 'test', 'production')
          .default('development'),
        PORT: Joi.number().default(3000),
        JWT_SECRET: Joi.string().min(32).required(),
        JWT_EXPIRATION_TIME: Joi.string().default('15m'),
        JWT_REFRESH_SECRET: Joi.string().default('7d'),
        CORS_ORIGIN: Joi.string().required(),
      }),
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60_000, // Time to live in milliseconds
        limit: 100, // Max number of requests within the ttl - counts requests per client (usually by IP).
      },
    ]),
    AuthModule,
    UsersModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard, // Apply rate limiting globally
    },
  ],
})
export class AppModule {}
