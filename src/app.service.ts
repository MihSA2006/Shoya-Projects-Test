import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      service: 'shoya-labs-project-test',
      timestamp: new Date().toISOString(),
    };
  }
}
