import { Component, Input } from '@angular/core';
import { Post } from '../../../core/models/post.model';
import { User } from '../../../core/models/user.model';
import { PostWidget } from '../../../shared/post-widget/post-widget';
import { CommentWidget } from '../../../shared/comment-widget/comment-widget';
import { Comment } from '../../../core/models/comment.model';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-post-details',
  imports: [PostWidget, CommentWidget, MatCardModule],
  templateUrl: './post-details.html',
  styleUrl: './post-details.scss'
})
export class PostDetails {
  @Input({ required: true }) post!: Post;
  @Input({ required: true }) userList!: User[];
  @Input({ required: true }) user!: User;
  @Input() commentList!: Comment[];
}
