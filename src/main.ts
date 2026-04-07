import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { Sequelize } from 'sequelize-typescript';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  console.log('env file', process.env.DB_PASSWORD)

  const sequelize = app.get(Sequelize)
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully');
  } catch (error) {
    console.error('❌ Database connection failed', error);
    process.exit(1);
  }

  const config = new DocumentBuilder()
    .setTitle('Task Management API')
    .setDescription('Task Management API documentation')
    .setVersion('1.0-DEVELOPMENT')
    .build();
  const document = SwaggerModule.createDocument(app, config);

  app.setGlobalPrefix('api/');
  SwaggerModule.setup('doc', app, document);
  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
