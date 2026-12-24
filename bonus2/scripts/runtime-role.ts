import {randomBytes} from 'node:crypto';
import {appendFile} from 'node:fs/promises';
import {Pool} from 'pg';
import {settings} from '../src/config.js';
const env=settings(),url=new URL(env.DATABASE_URL);if(!url.pathname.startsWith('/bonus02_'))throw Error('Dedicated Bonus02 database required');
const owner=new Pool({connectionString:env.DATABASE_URL,max:1});
try{
 const existing=await owner.query('SELECT 1 FROM pg_roles WHERE rolname=$1',['bonus02_runtime']);
 if(existing.rowCount){if(!process.env.APP_DATABASE_URL)throw Error('Runtime role exists: configure its existing secret locally, never overwrite it');}
 else{const password=randomBytes(32).toString('base64url');const statement=await owner.query<{sql:string}>("SELECT format('CREATE ROLE bonus02_runtime LOGIN PASSWORD %L', $1::text) AS sql",[password]);await owner.query(statement.rows[0]!.sql);await owner.query('GRANT bonus02_app TO bonus02_runtime');url.username='bonus02_runtime';url.password=password;await appendFile('.env','\nAPP_DATABASE_URL='+JSON.stringify(url.toString())+'\n',{mode:0o600});}
 console.log('Separate non-owner runtime login ready; credentials only in ignored local configuration.');
}finally{await owner.end();}
