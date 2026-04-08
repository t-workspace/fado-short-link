import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LinkEntity } from './link.entity';
import { generateShortHash } from './hash';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(LinkEntity)
    private readonly linkRepository: Repository<LinkEntity>,
  ) {}

  async createShortUrl(longUrl: string): Promise<LinkEntity> {
    // First, check if this longUrl has already been shortened (to avoid duplicates)
    const existingLong = await this.linkRepository.findOne({
      where: { long: longUrl },
    });
    if (existingLong) {
      return existingLong;
    }

    let collisionCount = 0;
    while (true) {
      const shortUrl = generateShortHash(longUrl, collisionCount);

      const existingShort = await this.linkRepository.findOne({
        where: { short: shortUrl },
      });
      if (existingShort) {
        // Collision exists (short URL matches but to a different long URL because we checked longURL earlier)
        collisionCount++;
      } else {
        const newLink = this.linkRepository.create({
          short: shortUrl,
          long: longUrl,
        });

        try {
          return await this.linkRepository.save(newLink);
        } catch (error: any) {
          // Handle potential unique constraint race conditions across different DBs
          // (PostgreSQL: 23505, MySQL/MariaDB: 1062 / ER_DUP_ENTRY, SQLite: SQLITE_CONSTRAINT)
          if (
            error.code === '23505' ||
            error.errno === 1062 ||
            error.code === 'ER_DUP_ENTRY' ||
            error.code === 'SQLITE_CONSTRAINT'
          ) {
            collisionCount++;
            continue;
          }
          throw error;
        }
      }
    }
  }

  async getLongUrl(shortUrl: string): Promise<LinkEntity> {
    const link = await this.linkRepository.findOne({
      where: { short: shortUrl },
    });
    if (!link) {
      throw new NotFoundException('Short URL not found');
    }
    return link;
  }
}
