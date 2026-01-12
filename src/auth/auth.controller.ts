import { Controller, Delete, Get, Post, Put } from '@nestjs/common';

@Controller('auth')
export class AuthController {
    @Get()
    get(): string {
    // your code here
    return `get auth`
    }
    @Post()
    post(): string {
        return `post auth`
    }
    @Delete()
    delete(): string {
        return `delete auth`
    }
    @Put()
    put(): string {
        return `put auth`
    }
}
