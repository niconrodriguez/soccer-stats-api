import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module'; // Modulo general
import { GlobalExceptionFilter } from './global-exception/global-exception.filter';
import { ValidationPipe } from '@nestjs/common';

// Configuracion para levantar el servidor!

async function service() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      transformOptions: { enableImplicitConversion: false },
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
service();
