import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs/promises';
import * as path from 'path';

@Injectable()
export class LocalStorageProvider {
  private readonly logger = new Logger(LocalStorageProvider.name);
  private readonly root: string;

  constructor(private readonly configService: ConfigService) {
    // read from config (backed by storage.config.ts) or fallback
    this.root =
      this.configService.get<string>('storage.root') ||
      path.resolve(process.cwd(), 'storage');
  }

  /**
   * Mirrors AwsS3Provider.storeBuffer signature used in your service.
   */
  public async storeBuffer(
    key: string,
    buffer: Buffer,
    _sha256Base64: string,
    _mimeType: string,
    _originalName: string,
  ): Promise<boolean> {
    const fullPath = path.join(this.root, key);
    await fs.mkdir(path.dirname(fullPath), { recursive: true });
    await fs.writeFile(fullPath, buffer);
    return true;
  }

  public async getFile(key: string): Promise<Uint8Array> {
    const fullPath = path.join(this.root, key);
    return fs.readFile(fullPath);
  }

  public async deleteFile(key: string): Promise<boolean> {
    const fullPath = path.join(this.root, key);
    try {
      await fs.unlink(fullPath);
      return true;
    } catch (err: any) {
      if (err?.code === 'ENOENT') {
        // Not found = already deleted
        return true;
      }
      this.logger.error(`deleteFile failed for ${key}`, err?.stack);
      return false;
    }
  }
}
