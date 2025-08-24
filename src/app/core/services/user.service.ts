import { inject, Injectable } from '@angular/core';
import { User } from '../models/user.model';
import { map, Observable } from 'rxjs';
import { UserDTO } from '../dtos/user.dto';
import { BaseService } from './base/base.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  readonly #baseService = inject(BaseService);

  getAll(): Observable<User[]> {
    return this.#baseService.get<UserDTO[]>(this.getAllUrl).pipe(map(_ => _.map(item => new User(item))));
  }

  private baseUrl = 'users/';
  private getAllUrl = this.baseUrl;
}
