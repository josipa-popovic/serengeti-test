import { ResolveFn } from '@angular/router';
import { Comment } from '../models/comment.model';
import { inject } from '@angular/core';
import { PostService } from '../services/post.service';

export const commentListResolver: ResolveFn<Comment[]> = (route, _state) => {
  const postService = inject(PostService);

  const data = route.params['id'];

  return postService.getComments(+data);
};
