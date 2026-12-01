import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');

  const config = new DocumentBuilder()
    .setTitle('Shoya Labs Project Test API')
    .setDescription('API backend NestJS de test avec Swagger')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = Number(process.env.PORT ?? 3001);
  await app.listen(port);
  console.log(`API démarrée sur http://localhost:${port}/api`);
  console.log(`Swagger UI disponible sur http://localhost:${port}/api/docs`);
  console.log(`OpenAPI JSON disponible sur http://localhost:${port}/api/docs-json`);
}
bootstrap();
