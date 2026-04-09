import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class ApiKeyMiddleware implements NestMiddleware {
  // Fix cứng API Key tại đây hoặc bạn có thể lấy bằng ConfigService/process.env
  private readonly FIXED_API_KEY = process.env.API_KEY;

  use(req: Request, res: Response, next: NextFunction) {
    // FE sẽ phải gửi API key qua header 'x-api-key'
    const apiKey = req.headers['x-api-key'];

    if (!apiKey) {
      throw new UnauthorizedException('API Key is missing');
    }

    if (apiKey !== this.FIXED_API_KEY) {
      throw new UnauthorizedException('Invalid API Key');
    }

    next();
  }
}
