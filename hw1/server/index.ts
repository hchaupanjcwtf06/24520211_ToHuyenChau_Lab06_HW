import 'dotenv/config';
import { createApp } from './app';
const port = Number(process.env.PORT ?? 3007);
createApp().listen(port, '127.0.0.1', () => console.info(`HW01 API listening on port ${port}`));
