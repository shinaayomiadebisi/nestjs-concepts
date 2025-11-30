import { Injectable } from '@nestjs/common';
import { HelloService } from 'src/hello/hello.service';

@Injectable()
export class UserService {
  // injecting service from other module
  // hello module must export hello service
  // user module must import hello mudule

  constructor(private readonly helloService: HelloService) {}

  getAllUsers() {
    return [
      {
        id: 1,
        name: 'Shinaayomi',
      },
      {
        id: 2,
        name: 'Olamilekan',
      },
      {
        id: 3,
        name: 'Opeyemi',
      },
    ];
  }

  getUserById(id: number) {
    const user = this.getAllUsers().find((user) => user.id === id);
    return user;
  }

  getWelcomeMessage(userId: number) {
    const user = this.getUserById(userId);

    if (!user) {
      return 'User not found!';
    }

    return this.helloService.getHelloWithName(user?.name);
  }
}
