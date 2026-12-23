import sharp from 'sharp';
import {UploadIssue} from './ingest.js';
sharp.cache({files:0,memory:16,items:8});sharp.concurrency(1);
type ImageKind='png'|'jpeg'|'webp';
const mimes:Record<ImageKind,string>={png:'image/png',jpeg:'image/jpeg',webp:'image/webp'};
export function signature(bytes:Buffer):ImageKind|null{
 if(bytes.length>=33&&bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))&&bytes.toString('ascii',12,16)==='IHDR')return 'png';
 if(bytes.length>=4&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return 'jpeg';
 if(bytes.length>=20&&bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP')return 'webp';
 return null;
}
export async function verifyImage(bytes:Buffer,declared:string){
 const kind=signature(bytes);if(!kind||mimes[kind]!==declared)throw new UploadIssue(415,'Image signature mismatch');
 const complete=kind==='png'?bytes.subarray(-12).equals(Buffer.from([0,0,0,0,73,69,78,68,174,66,96,130])):kind==='jpeg'?bytes[bytes.length-2]===255&&bytes[bytes.length-1]===217:bytes.readUInt32LE(4)+8===bytes.length;
 if(!complete)throw new UploadIssue(415,'Incomplete image');
 try{
  const image=sharp(bytes,{failOn:'warning',limitInputPixels:4_000_000,animated:false}).timeout({seconds:1});
  const metadata=await image.metadata();if(metadata.format!==kind||!metadata.width||!metadata.height||(metadata.pages??1)!==1)throw Error('Image outside supported limits');
  await image.raw().toBuffer();
  return {format:kind,mime:mimes[kind],width:metadata.width,height:metadata.height,bytes:bytes.length};
 }catch{throw new UploadIssue(415,'Image decode rejected');}
}
