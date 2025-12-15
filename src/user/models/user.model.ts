import { ObjectType, Field, Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { UserRole } from '../../generated/prisma/client';

@ObjectType()
export class User {
  @Field(() => Int)
  id: number;

  @Field({ nullable: true })
  email?: string;

  @Field({ nullable: true })
  name?: string;

  @Field({ nullable: true })
  phone?: string;

  @Field({ nullable: true })
  countryCode?: string;

  @Field({ nullable: true })
  password?: string;

  @Field(() => String)
  role: UserRole;

  @Field()
  isProfileCompleted: boolean;

  @Field()
  isDeleted: boolean;

  @Field()
  isActive: boolean;

  @Field(() => GraphQLJSON, { nullable: true }) // Explicitly specify JSON type
  keys?: any;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
