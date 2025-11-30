import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module'; // Adjust path as necessary
import { PrismaService } from './prisma/prisma.service';
import { UserModule } from './user/user.module';
import { GraphQLModule } from './graphql/graphql.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Available everywhere
      load: [configuration],
      envFilePath: '.env',
    }),
    PrismaModule,
    UserModule,
    GraphQLModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
