import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Comment } from '../../core/models/comment.model';

@Component({
  selector: 'app-comment-widget',
  imports: [MatCardModule],
  templateUrl: './comment-widget.html',
  styleUrl: './comment-widget.scss'
})
export class CommentWidget {
  @Input({ required: true }) comment!: Comment;
}
