import multer from 'multer';import type {ErrorRequestHandler,Request} from 'express';import {UploadIssue} from './ingest.js';
export {inspected} from './upload-contract.js';
export function discardUpload(request:Pick<Request,'file'>){if(request.file){if(Buffer.isBuffer(request.file.buffer))request.file.buffer.fill(0);delete request.file;}}
export const inspectionErrors:ErrorRequestHandler=(error:unknown,request,response,next)=>{
 void next;discardUpload(request);if(response.headersSent)return;
 const status=error instanceof UploadIssue?error.status:error instanceof multer.MulterError?error.code==='LIMIT_FILE_SIZE'?413:400:500;
 const codes:Record<number,string>={400:'INVALID_MULTIPART',408:'UPLOAD_TIMEOUT',413:'UPLOAD_TOO_LARGE',415:'UNSUPPORTED_IMAGE',429:'INSPECTION_BUSY',500:'INSPECTION_UNAVAILABLE'};
 response.status(status).json({error:status===500?'Inspection unavailable':'Upload rejected',code:codes[status]});
};
