import sharp from 'sharp';
export const harmlessExecutableLike=Buffer.from('MZ\0\0INERT TEST FIXTURE - contains no executable program.','utf8');
export const plainText=Buffer.from('This is text, even if its filename ends in .png.','utf8');
export async function imageBytes(format:'png'|'jpeg'|'webp'){return sharp({create:{width:12,height:12,channels:3,background:'#b5e5c6'}}).toFormat(format).toBuffer();}
