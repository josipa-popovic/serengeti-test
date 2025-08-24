import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { commentListResolver } from './comment.resolver';
import { Comment } from '../models/comment.model';

describe('commentListResolver', () => {
  const executeResolver: ResolveFn<Comment[]> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => commentListResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
