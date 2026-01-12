import { Controller, Delete, Get, Post, Put } from '@nestjs/common';

@Controller('assignments')
export class AssignmentsController {
    @Get()
    get(): string {
    // your code here
    return `get assignments`
    }
    @Post()
    post(): string {
        return `post assignments`
    }
    @Delete()
    delete(): string {
        return `delete assignments`
    }
    @Put()
    put(): string {
        return `put assignments`
    }
}



