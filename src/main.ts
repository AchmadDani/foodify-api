import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validasi DTO di seluruh route
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,            // hapus field yang tidak didefinisikan di DTO
    forbidNonWhitelisted: true, // lempar error kalau ada field liar
    transform: true,            // casting tipe (string → number, dll) sesuai DTO
  }));

  // Bungkus response
  app.useGlobalInterceptors(new ResponseInterceptor());

  await app.listen(process.env.PORT || 3000);
  console.log(`Foodify API running on http://localhost:${process.env.PORT || 3000}`);
}
bootstrap();
