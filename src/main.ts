import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config } from 'dotenv';
import * as swaggerUi from 'swagger-ui-express';
import * as YAML from 'yamljs';
import { join, dirname } from 'node:path';

config();
const PORT = process.env.PORT;

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const swaggerDocument = YAML.load(join(dirname(''), 'doc/api.yaml'));
  app.use('/doc', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
  await app.listen(PORT);
}
bootstrap();
