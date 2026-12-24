import {expect,it} from 'vitest';
import {settingsSchema} from '../src/config.js';
it('refuses external previews, credentials/query/path and invalid ports',()=>{for(const value of ['https://example.com','http://127.0.0.1/private','http://user:secret@127.0.0.1','http://127.0.0.1/?x=1'])expect(settingsSchema.safeParse({PREVIEW_ORIGIN:value}).success).toBe(false);expect(settingsSchema.safeParse({PORT:12}).success).toBe(false);});
