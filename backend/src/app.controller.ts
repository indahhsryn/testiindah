import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getRoot() {
    return {
      message: 'API is running',
      status: 'OK',
      endpoints: {
        register: 'POST /auth/register',
        login: 'POST /auth/login',
        todos: 'GET/POST/PUT/DELETE /todos',
      },
    };
  }
}
