import { Controller, Delete, Get, Post, Put, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import {type User} from './users.interface';
import { newUser, type CreateUser } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
    constructor(private UsersService: UsersService) {}
    @Get()
    get(): string {
    // your code here
    return `get users`
    }
    @Post()
    post(): string {
        return `post users`
    }
    @Delete()
    delete(): string {
        return `delete users`
    }
    @Put()
    put(): string {
        return `put users`
    }
    @Post("singin")
        async create(@Body() createUserDto: CreateUser) {
            console.log(createUserDto)
        // let newuser :User = {
        //     name:createUserDto.name,
        //     id:this.UsersService.getLength(),
        //     role:this.UsersService.addRole(createUserDto.password)
        // }; 
        // this.UsersService.create(newuser);
        // return newuser
    }
    @Get("singin")
        async findAll(): Promise<User[]> {
            return this.UsersService.findAll();
    }   
}


