import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(private configService: ConfigService) {
    const adapter = new PrismaPg({
      connectionString: configService.get<number>('DATABASE_URL'),
    });
    super({ adapter }); // Pass the adapter to the PrismaClient constructor
  }

  async onModuleInit() {
    try {
      await this.$connect();
    } catch (err) {
      console.error('❌ Failed to connect to Prisma database:', err);
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
