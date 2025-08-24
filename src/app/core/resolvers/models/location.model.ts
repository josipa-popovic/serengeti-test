import { LocationDTO } from "../../dtos/location.dto";

export class Location {
    lat: number;
    lng: number;

    constructor(location: LocationDTO) {
        this.lat = location.lat;
        this.lng = location.lng;
    }
}