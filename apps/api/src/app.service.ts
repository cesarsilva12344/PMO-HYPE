import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth(): string {
    return 'PMO Hub AI API is healthy! 🚀';
  }
}
