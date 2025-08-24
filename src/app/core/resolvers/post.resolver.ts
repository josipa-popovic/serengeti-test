import { ResolveFn } from '@angular/router';
import { PostService } from '../services/post.service';
import { inject } from '@angular/core';
import { Post } from '../models/post.model';

export const postResolver: ResolveFn<Post> = (route, _state) => {
  const postService = inject(PostService);

  const data = route.params['id'];

  return postService.getOne(+data);
};
