import { Injectable, ConflictException } from '@nestjs/common';
import * as argon2 from 'argon2';

type User = {
  id: number;
  email: string;
  passwordHash: string;
};
const memoryDB: User[] = [];

@Injectable()
export class UsersService {
  async create(email: string, password: string) {
    const existing = memoryDB.find((u) => u.email === email);
    if (existing) {
      throw new ConflictException('Email already in use'); //409
    }

    const passwordHash = await argon2.hash(password);

    const user = {
      id: memoryDB.length + 1,
      email,
      passwordHash,
    };
    memoryDB.push(user);
    return { id: user.id, email: user.email };
  }

  findByEmail(email: string) {
    return memoryDB.find((u) => u.email === email);
  }

  verifyPassword(user: User, password: string) {
    return argon2.verify(user.passwordHash, password);
  }
}
