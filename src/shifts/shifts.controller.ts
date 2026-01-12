import { Controller, Delete, Get, Post, Put } from '@nestjs/common';

@Controller('shifts')
export class ShiftsController {
    @Get()
    get(): string {
    // your code here
    return `get shifts`
    }
    @Post()
    post(): string {
        return `post shifts`
    }
    @Delete()
    delete(): string {
        return `delete shifts`
    }
    @Put()
    put(): string {
        return `put shifts`
    }
}
