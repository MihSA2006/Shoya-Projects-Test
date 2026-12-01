import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('Health')
@Controller('health')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: "Vérifier l'état de l'API" })
  @ApiResponse({
    status: 200,
    description: 'Le service est opérationnel',
    schema: {
      example: { status: 'ok', service: 'shoya-labs-project-test', timestamp: '2026-12-01T12:00:00.000Z' },
    },
  })
  getHealth() {
    return this.appService.getHealth();
  }
}
