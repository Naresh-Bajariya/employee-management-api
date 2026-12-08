import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { AppInfo } from './app.model';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('welcome')
  getWelcome() {
    return this.appService.getWelcome();
  }

  @Get('health')
  getHealth() {
    return this.appService.getHealth();
  }

  @Get('info')
  getInfo(): AppInfo {
    return this.appService.getInfo();
  }
}
