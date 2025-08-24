import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User } from '../core/models/user.model';
import { UserWidget } from '../shared/user-widget/user-widget';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, UserWidget],
  templateUrl: './layout.html',
  styleUrl: './layout.scss'
})
export class Layout {
  /**
   * In real-world scenario lack of available data on current user would result in
   * redirect to log-in page. Since we do not have a log-in page for this scenario our error handling
   * is rudimentary.
   */
  user = JSON.parse(localStorage.getItem('USER') ?? '') as User;
}
