import { UserDTO } from "../../dtos/user.dto";
import { randomImage } from "../../utils/image.util";
import { Address } from "./address.model";
import { Company } from "./company.model";

export class User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: Address;
    phone: string;
    website: string;
    company: Company;

    likedPosts: number[];
    dislikedPosts: number[];
    userImage: string;

    constructor(user: UserDTO) {
        this.id = user.id;
        this.name = user.name;
        this.username = user.username;
        this.email = user.email;
        this.address = user.address;
        this.phone = user.phone;
        this.website = user.website;
        this.company = user.company;

        this.likedPosts = [];
        this.dislikedPosts = [];
        this.userImage = randomImage();
    }
}
