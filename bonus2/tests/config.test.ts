import {expect,it} from 'vitest';
import {settingsSchema} from '../src/config.js';
it('rejects a swapped database protocol and nonnumeric port',()=>{expect(settingsSchema.safeParse({DATABASE_URL:'mongodb://127.0.0.1/x',MONGODB_URI:'postgres://127.0.0.1/x',PORT:'oops'}).success).toBe(false);});
