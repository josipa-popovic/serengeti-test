import { CommentDTO } from "../dtos/comment.dto";

export class Comment {
    postId: number;
    id: number;
    name: string;
    email: string;
    body: string;

    views: number;

    constructor(comment: CommentDTO) {
        this.postId = comment.postId;
        this.id = comment.id;
        this.name = comment.name;
        this.email = comment.email;
        this.body = comment.body;

        this.views = Math.floor(Math.random() * 999);
    }
}