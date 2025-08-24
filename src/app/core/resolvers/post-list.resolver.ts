import { ResolveFn } from '@angular/router';
import { PostService } from '../services/post.service';
import { inject } from '@angular/core';
import { Post } from '../models/post.model';
import { shuffle } from '../utils/array.util';
import { map } from 'rxjs';

export const postListResolver: ResolveFn<Post[]> = (_route, _state) => {
  const postService = inject(PostService);

  // Shuffle is just so posts are not sorted like they are in original data set
  return postService.getAll().pipe(map(_ => shuffle(_)));
};
