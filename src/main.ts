import { NestFactory } from '@nestjs/core';
import morgan from 'morgan';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Custom token to log GraphQL operation name
  // morgan.token('graphql', (req) => {
  //   if (!req.body) return '';
  //   const { operationName, query } = req.body;

  //   if (operationName) return operationName;

  //   if (query) {
  //     // match query/mutation and first field
  //     const match = query.match(/\{\s*(\w+)/);
  //     if (match) return match[1]; // first field inside {}
  //   }

  //   return '';
  // });

  // app.use(
  //   morgan(':method :url :status :res[content-length] - :response-time ms :graphql'),
  // );

  const config = app.get(ConfigService);
  const port = config.get<number>('PORT') || 3001;
  await app.listen(port);
}
bootstrap();
