import { AddressDTO } from '../../dtos/address.dto';
import { Location } from './location.model';

export class Address {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: Location;

    constructor(address: AddressDTO) {
        this.street = address.street;
        this.suite = address.suite;
        this.city = address.city;
        this.zipcode = address.zipcode;
        this.geo = address.geo;
    }
}