import { PostDTO } from "../dtos/post.dto";

export class Post {
    userId: number;
    id: number;
    title: string;
    body: string;

    likes: number;
    dislikes: number;
    date: Date;
    views: number;

    constructor(post: PostDTO) {
        this.userId = post.userId;
        this.id = post.id;
        this.title = post.title;
        this.body = post.body;

        this.likes = Math.floor(Math.random() * 99);
        this.dislikes = Math.floor(Math.random() * 99);
        this.date = new Date();
        this.views = Math.floor(Math.random() * 999);
    }
}