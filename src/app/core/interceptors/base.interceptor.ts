import { HttpEvent, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { Observable } from "rxjs";
import { ENVIRONMENT } from "../utils/environment.token";
import { inject } from "@angular/core";

export function baseInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
    const environment = inject(ENVIRONMENT);

    const request = req.clone({
        url: `${environment.apiUrl}/${req.url}`
    })

    return next(request);
}