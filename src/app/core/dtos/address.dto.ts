import { LocationDTO } from "./location.dto";

export interface AddressDTO {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: LocationDTO;
}