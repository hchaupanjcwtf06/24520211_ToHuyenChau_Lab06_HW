import 'dotenv/config';
import { createApp } from './app';
import { connectDatabase, PostModel } from './model';
import { z } from 'zod';
const port = Number(process.env.PORT ?? 3007);
await connectDatabase(z.string().min(1).parse(process.env.MONGODB_URI));
await PostModel.init();
createApp().listen(port, '127.0.0.1', () => console.info(`HW01 API listening on port ${port}`));
