import { registerAs } from '@nestjs/config';
import * as path from 'path';

export default registerAs('storage', () => ({
  // use bracket access for env
  root: process.env['STORAGE_ROOT'] || path.resolve(process.cwd(), 'storage'),
}));
