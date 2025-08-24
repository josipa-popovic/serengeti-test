import { User } from "../models/user.model";

export const userDummy: User = {
    id: -1,
    name: 'Unknown',
    username: 'Unknown',
    email: 'Unknown',
    address: {
        street: 'Unknown',
        suite: 'Unknown',
        city: 'Unknown',
        zipcode: 'Unknown',
        geo: {
            lat: 0,
            lng: 0
        }
    },
    phone: 'Unknown',
    website: 'Unknown',
    company: {
        name: 'Unknown',
        catchPhrase: 'Unknown',
        bs: 'Unknown'
    },
    likedPosts: [],
    dislikedPosts: [],
    userImage: ''
}