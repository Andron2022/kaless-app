import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as process from 'node:process';
import {DocumentBuilder, SwaggerModule} from "@nestjs/swagger";
import {JwtAuthGuard} from "./auth/jwt-auth.guard";


const start = async () => {
  try {
    const PORT = process.env.PORT || 5001;
    const app = await NestFactory.create(AppModule); // экземпляр приложения
    
    const config = new DocumentBuilder() // паттерн, который постепенно позволяет для объекта задавать какие-то параметры
        .setTitle('Backend магазина дверей')
        .setDescription('Описание REST API серверной части проекта')
        .setVersion('1.0')
        .addTag('my ferst project')
        .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('/api/docs', app, document);
    // app.useGlobalGuards(JwtAuthGuard); // ограничим доступ ко всем эндпоинтам можно передавать несколько гуардов
    
    await app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });
  } catch(e) {
    console.log(e);
  }
}

start();