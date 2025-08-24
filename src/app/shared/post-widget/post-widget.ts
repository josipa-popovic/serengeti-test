import { Component, HostListener, inject, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Post } from '../../core/models/post.model';
import { MatIconModule } from '@angular/material/icon';
import { User } from '../../core/models/user.model';
import { userDummy } from '../../core/data/user.data';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-post-widget',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './post-widget.html',
  styleUrl: './post-widget.scss'
})
export class PostWidget {
  readonly #router = inject(Router);

  @Input({ required: true }) post!: Post;
  @Input({ required: true }) userList!: User[];
  @Input({ required: true }) user!: User;
  @Input() interact = true;

  like(event: MouseEvent): void {
    event.stopPropagation();

    // if a post was already liked - remove that like
    if (this.user.likedPosts.includes(this.post.id)) {
      this.post.likes--;

      const index = this.user.likedPosts.indexOf(this.post.id);
      if (index > -1) {
        this.user.likedPosts.splice(index, 1);
      }

      return;
    }

    // if a post was disliked - remove the dislike and like it
    if (this.user.dislikedPosts.includes(this.post.id)) {
      this.post.dislikes--;

      const index = this.user.dislikedPosts.indexOf(this.post.id);
      if (index > -1) {
        this.user.dislikedPosts.splice(index, 1);
      }
    }

    this.post.likes++;
    this.user.likedPosts = this.user.likedPosts.concat(this.post.id);
  }

  dislike(event: MouseEvent): void {
    event.stopPropagation();

    // if a post was already disliked - remove that dislike
    if (this.user.dislikedPosts.includes(this.post.id)) {
      this.post.dislikes--;

      const index = this.user.dislikedPosts.indexOf(this.post.id);
      if (index > -1) {
        this.user.dislikedPosts.splice(index, 1);
      }

      return;
    }

    // if a post was liked - remove the like and dislike it
    if (this.user.likedPosts.includes(this.post.id)) {
      this.post.likes--;

      const index = this.user.likedPosts.indexOf(this.post.id);
      if (index > -1) {
        this.user.likedPosts.splice(index, 1);
      }
    }


    this.post.dislikes++;
    this.user.dislikedPosts = this.user.dislikedPosts.concat(this.post.id);
  }

  isPostLiked(): boolean {
    return this.user.likedPosts.includes(this.post.id);
  }

  isPostDisliked(): boolean {
    return this.user.dislikedPosts.includes(this.post.id);
  }

  getUser(userId: number): User {
    // It is not that crucial info, so we can get away with dummy
    return this.userList.find(_ => _.id === userId) ?? userDummy;
  }

  @HostListener('click')
  onPostClick(): void {
    if (this.interact)
      this.#router.navigateByUrl(`${this.post.id}`);
  }
}
