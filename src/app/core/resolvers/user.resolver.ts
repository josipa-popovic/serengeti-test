import { ResolveFn } from '@angular/router';
import { User } from '../models/user.model';

export const userResolver: ResolveFn<User> = (_route, _state) => {
  /**
   * In real-world scenario lack of available data on current user would result in
   * redirect to log-in page. Since we do not have a log-in page for this scenario our error handling
   * is rudimentary.
   */
  return JSON.parse(localStorage.getItem('USER') ?? '');
};
