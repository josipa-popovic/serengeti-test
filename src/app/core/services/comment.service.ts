import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { BaseService } from './base/base.service';
import { Comment } from '../models/comment.model';
import { CommentDTO } from '../dtos/comment.dto';

@Injectable({
  providedIn: 'root'
})
export class CommentService {
  readonly #baseService = inject(BaseService);

  getAll(): Observable<Comment[]> {
    return this.#baseService.get<CommentDTO[]>(this.getAllUrl).pipe(map(_ => _.map(item => new Comment(item))));
  }

  private baseUrl = 'comments/';

  private getAllUrl = this.baseUrl;
}
