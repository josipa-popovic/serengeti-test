import { inject, Injectable } from '@angular/core';
import { BaseService } from './base/base.service';
import { map, Observable } from 'rxjs';
import { Post } from '../models/post.model';
import { PostDTO } from '../dtos/post.dto';
import { CommentDTO } from '../dtos/comment.dto';
import { Comment } from '../models/comment.model';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  readonly #baseService = inject(BaseService);

  getAll(): Observable<Post[]> {
    return this.#baseService.get<PostDTO[]>(this.getAllUrl).pipe(map(_ => _.map(item => new Post(item))));
  }

  getOne(id: number): Observable<Post> {
    return this.#baseService.get<PostDTO>(this.getOneUrl(id)).pipe(map(_ => new Post(_)))
  }

  getComments(id: number): Observable<Comment[]> {
    return this.#baseService.get<CommentDTO[]>(this.getCommentsUrl(id)).pipe(map(_ => _.map(item => new Comment(item))));
  }

  private baseUrl = 'posts/';
  private getAllUrl = this.baseUrl;
  private getOneUrl = (id: number) => this.baseUrl + `${id}`;
  private getCommentsUrl = (id: number) => this.baseUrl + `${id}/comments`;
}
