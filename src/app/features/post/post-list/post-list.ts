import { Component, Input } from '@angular/core';
import { PostWidget } from "../../../shared/post-widget/post-widget";
import { Post } from '../../../core/models/post.model';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-post-list',
  imports: [PostWidget],
  templateUrl: './post-list.html',
  styleUrl: './post-list.scss'
})
export class PostList {
  @Input({ required: true }) postList!: Post[];
  @Input({ required: true }) user!: User;
  @Input({ required: true }) userList!: User[];
}
