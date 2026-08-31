import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import "dotenv/config";

async function bootstrap() {
  const app = await NestFactory.create(AppModule,{
    // Disable NestJS's built-in body parser to allow Better Auth to handle the raw request body:
    bodyParser: false, 
  }
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
