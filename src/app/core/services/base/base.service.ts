import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BaseService {
  readonly #httpClient = inject(HttpClient);

  get<T>(url: string): Observable<T> {
    return this.#httpClient.get<T>(url).pipe(catchError((error: unknown) => {
      // least we can do when we encounter an error is log it
      console.error(error);

      return throwError(() => error);
    }))
  }
}
