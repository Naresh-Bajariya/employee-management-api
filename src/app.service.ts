import { Injectable } from '@nestjs/common';
import { AppInfo } from './app.model';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getWelcome(): {
    message: string;
    version: string;
  } {
    return {
      message: 'Welcome to Employee Management API',
      version: '1.0.0',
    };
  }

  // Returns basic application health information
  getHealth(): {
    status: string;
    timestamp: string;
  } {
    return {
      status: 'OK',
      timestamp: new Date().toISOString(),
    };
  }

  getInfo(): AppInfo {
    return {
      name: 'Employee Management System',
      framework: 'NestJS',
      language: 'TypeScript',
      version: '1.0.0',
      status: 'Running',
    };
  }
}
