import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: [
      'http://ecard.fadoai.com',
      'https://fado-connectly.vercel.app',
      'http://localhost:3000',
      'http://172.28.160.1:3000',
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  const port = process.env.PORT || 8088;

  await app.listen(port, '0.0.0.0');
}
bootstrap();
