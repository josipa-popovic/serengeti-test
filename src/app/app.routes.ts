import { Routes } from '@angular/router';
import { PostList } from './features/post/post-list/post-list';
import { PostDetails } from './features/post/post-details/post-details';
import { postListResolver } from './core/resolvers/post-list.resolver';
import { userResolver } from './core/resolvers/user.resolver';
import { userListResolver } from './core/resolvers/user-list.resolver';
import { postResolver } from './core/resolvers/post.resolver';
import { commentListResolver } from './core/resolvers/comment.resolver';

export const routes: Routes = [
    {
        path: '',
        component: PostList,
        resolve: {
            postList: postListResolver,
            user: userResolver,
            userList: userListResolver
        },
    },
    {
        path: ':id',
        component: PostDetails,
        resolve: {
            post: postResolver,
            user: userResolver,
            userList: userListResolver,
            commentList: commentListResolver
        },
    },
    {
        path: '**',
        redirectTo: '',
    }
];
