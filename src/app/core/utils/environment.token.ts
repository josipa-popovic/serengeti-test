import { InjectionToken } from "@angular/core";
import { Environment } from "../models/base/environment.model";
import { environment } from "../../environments/environment";

export const ENVIRONMENT = new InjectionToken<Environment>('App Environment', {
    providedIn: 'root',
    factory: () => environment
});