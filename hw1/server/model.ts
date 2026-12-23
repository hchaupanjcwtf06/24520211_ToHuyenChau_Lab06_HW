import mongoose, { Schema } from 'mongoose';
import type { InferSchemaType } from 'mongoose';

const postModelSchema = new Schema({
  text: { type: String, required: true, maxlength: 2000 },
  mediaUrl: { type: String, required: true },
  authorUid: { type: String, required: true, index: true },
  authorName: { type: String, required: true, maxlength: 80 },
  clientMutationId: { type: String, required: true }
}, { timestamps: true, versionKey: false });
postModelSchema.index({ createdAt: -1 });
postModelSchema.index({ authorUid: 1, clientMutationId: 1 }, { unique: true });
export const PostModel = mongoose.model('Hw1Post', postModelSchema);
export type StoredPost = InferSchemaType<typeof postModelSchema>;

let connection: Promise<typeof mongoose> | undefined;
export function connectDatabase(uri: string) {
  connection ??= mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 }).catch((error: unknown) => {
    connection = undefined;
    throw error;
  });
  return connection;
}
export async function disconnectDatabase() {
  await mongoose.disconnect();
  connection = undefined;
}
