import mongoose,{type Connection} from 'mongoose';
import {z} from 'zod';
const request={clientRequestId:z.uuid()};
export const postPayload=z.object({text:z.string().trim().min(1).max(1000)}).strict();
export const reelPayload=z.object({caption:z.string().trim().min(1).max(160),durationSeconds:z.number().positive().max(60),frameRate:z.number().int().min(1).max(120)}).strict();
export const streakPayload=z.object({team:z.string().trim().min(1).max(60),consecutiveLosses:z.number().int().min(0).max(30),matchIds:z.array(z.uuid()).min(1).max(30)}).strict();
export const contentInput=z.discriminatedUnion('kind',[
 z.object({...request,kind:z.literal('Post'),payload:postPayload}).strict(),
 z.object({...request,kind:z.literal('Reel'),payload:reelPayload}).strict(),
 z.object({...request,kind:z.literal('Streak'),payload:streakPayload}).strict()
]);
export type ContentInput=z.infer<typeof contentInput>;
type ContentBase={_id:string;clientRequestId:string;ownerId:string;kind:ContentInput['kind'];status:'visible'|'hidden';moderationRevision:number;createdAt:Date;updatedAt:Date};
export function contentModels(connection:Connection){
 const schema=new mongoose.Schema<ContentBase>({_id:{type:String,required:true,validate:(v:string)=>z.uuid().safeParse(v).success},clientRequestId:{type:String,required:true,validate:(v:string)=>z.uuid().safeParse(v).success},ownerId:{type:String,required:true},status:{type:String,enum:['visible','hidden'],default:'visible',required:true},moderationRevision:{type:Number,default:0,min:0,required:true}},{timestamps:true,strict:'throw',discriminatorKey:'kind',collection:'contents'});
 schema.index({createdAt:-1,_id:-1});schema.index({clientRequestId:1},{unique:true});schema.index({ownerId:1,createdAt:-1});
 const Content=connection.model<ContentBase>('Content',schema);
 const Post=Content.discriminator('Post',new mongoose.Schema({payload:{type:new mongoose.Schema({text:{type:String,required:true,maxLength:1000}},{_id:false,strict:'throw'}),required:true}},{strict:'throw'}));
 const Reel=Content.discriminator('Reel',new mongoose.Schema({payload:{type:new mongoose.Schema({caption:{type:String,required:true,maxLength:160},durationSeconds:{type:Number,required:true,min:.001,max:60},frameRate:{type:Number,required:true,min:1,max:120}},{_id:false,strict:'throw'}),required:true}},{strict:'throw'}));
 const Streak=Content.discriminator('Streak',new mongoose.Schema({payload:{type:new mongoose.Schema({team:{type:String,required:true,maxLength:60},consecutiveLosses:{type:Number,required:true,min:0,max:30},matchIds:{type:[String],required:true,validate:(v:string[])=>v.length>0&&v.length<=30&&v.every(id=>z.uuid().safeParse(id).success)}},{_id:false,strict:'throw'}),required:true}},{strict:'throw'}));
 return {Content,Post,Reel,Streak};
}
export type ContentModels=ReturnType<typeof contentModels>;
