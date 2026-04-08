import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { AppService } from './app.service';

@Controller('links')
export class AppController {
  constructor(private readonly linkService: AppService) {}

  @Post()
  async createShortLink(@Body('longUrl') longUrl: string) {
    const shortUrl = await this.linkService.createShortUrl(longUrl);
    return { shortUrl };
  }

  @Get(':short')
  async redirect(@Param('short') short: string, @Res() res: Response) {
    const link = await this.linkService.getLongUrl(short);
    return res.redirect(HttpStatus.FOUND, link.long);
  }
}
