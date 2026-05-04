import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3002);  // Измените порт на 3002 (или любой свободный)
  console.log(`🚀 Приложение запущено на порту 3002`);
  console.log(`📚 API книг: http://localhost:3002/books`);
}
bootstrap();