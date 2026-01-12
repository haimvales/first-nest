import { Injectable } from '@nestjs/common';
import {type User} from './users.interface'


@Injectable()
export class UsersService {
  private readonly users: User[] = [];

  create(user: User) {
    this.users.push(user);
  }

  findAll(): User[] {
    return this.users;
  }
  getLength(){
    return this.users.length + 1
  }
  addRole(password){
    if(password === 1234)
        return `ch`
    if(password === 2468)
        return `me`
    else
        return `kl`
  }
}

