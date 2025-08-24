import { ResolveFn } from '@angular/router';
import { User } from '../models/user.model';
import { UserService } from '../services/user.service';
import { inject } from '@angular/core';

export const userListResolver: ResolveFn<User[]> = (_route, _state) => {
  const userService = inject(UserService);

  return userService.getAll()
};
