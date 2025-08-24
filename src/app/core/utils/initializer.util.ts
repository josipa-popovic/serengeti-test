import { inject } from "@angular/core";
import { map, Observable, tap } from "rxjs";
import { UserService } from "../services/user.service";

export function appInitializer(): void | Observable<unknown> | Promise<unknown> {
    /**
     * For the purpose of this assignment I will assume random person is logged in
     */
    const userService = inject(UserService);

    return userService.getAll().pipe(map(_ => _[Math.floor(Math.random() * _.length)]), tap(_ => localStorage.setItem('USER', JSON.stringify(_))));
}