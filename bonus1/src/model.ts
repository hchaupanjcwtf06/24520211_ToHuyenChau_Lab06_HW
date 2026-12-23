import mongoose,{Schema,type InferSchemaType} from 'mongoose';import {z} from 'zod';import {postRecord} from './contract.js';
const schema=new Schema({clientRequestId:{type:String,required:true,immutable:true,validate:{validator:(value:string)=>z.uuid().safeParse(value).success,message:'Invalid UUID'}},text:{type:String,required:true,trim:true,minlength:1,maxlength:500}},{timestamps:true,strict:'throw'});
schema.index({clientRequestId:1},{unique:true});schema.index({createdAt:-1,_id:-1});
export function toRecord(row:InferSchemaType<typeof schema>&{_id:unknown}){return postRecord.parse({_id:String(row._id),clientRequestId:row.clientRequestId,text:row.text,createdAt:row.createdAt.toISOString()});}
export async function connectStore(uri:string){const connection=mongoose.createConnection(uri,{serverSelectionTimeoutMS:8000});try{await connection.asPromise();const Post=connection.model('ThreadPost',schema);await Post.init();return {connection,Post};}catch(error){await connection.close();throw new Error('Bonus database unavailable',{cause:error});}}
export type Store=Awaited<ReturnType<typeof connectStore>>;
