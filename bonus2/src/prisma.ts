import {PrismaPg} from '@prisma/adapter-pg';
import {PrismaClient} from './generated/prisma/client.js';
export function relationalClient(connectionString:string){return new PrismaClient({adapter:new PrismaPg({connectionString,max:5,connectionTimeoutMillis:10000})});}
