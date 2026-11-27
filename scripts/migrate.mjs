import fs from 'node:fs/promises';
import {neon} from '@neondatabase/serverless';
if(!process.env.DATABASE_URL)throw Error('DATABASE_URL is not configured');
const sql=neon(process.env.DATABASE_URL);
await sql.query(await fs.readFile(new URL('../db/001_workspace.sql',import.meta.url),'utf8'));
console.log('FinanceOS workspace schema is ready.');
