import {PrismaPg} from '@prisma/adapter-pg';
import {PrismaClient} from './generated/prisma/client.js';
export function relationalClient(connectionString:string){return new PrismaClient({adapter:new PrismaPg({connectionString,max:5,connectionTimeoutMillis:10000,statement_timeout:5000,query_timeout:6000,options:'-c lock_timeout=3000'})});}
