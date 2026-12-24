import {Pool} from 'pg';
import mongoose from 'mongoose';
export async function connectStores(input:{DATABASE_URL:string;MONGODB_URI:string}){
  const pg=new Pool({connectionString:input.DATABASE_URL,max:5,connectionTimeoutMillis:10000,idleTimeoutMillis:10000,statement_timeout:5000});
  const mongo=mongoose.createConnection(input.MONGODB_URI,{serverSelectionTimeoutMS:10000,socketTimeoutMS:10000,maxPoolSize:5});
  try{await Promise.all([pg.query('SELECT 1 AS connected'),mongo.asPromise()]);}
  catch{await Promise.allSettled([pg.end(),mongo.close()]);throw new Error('Separate database connection check failed; connection strings withheld');}
  let closed=false;
  return {pg,mongo,async close(){if(closed)return;closed=true;await Promise.all([pg.end(),mongo.close()]);}};
}
