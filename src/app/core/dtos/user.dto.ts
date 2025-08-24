import { AddressDTO } from "./address.dto";
import { CompanyDTO } from "./company.dto";

export interface UserDTO {
    id: number;
    name: string;
    username: string;
    email: string;
    address: AddressDTO;
    phone: string;
    website: string;
    company: CompanyDTO;
}