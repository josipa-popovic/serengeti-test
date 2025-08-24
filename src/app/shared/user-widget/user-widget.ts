import { Component, Input } from '@angular/core';
import { User } from '../../core/models/user.model';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-user-widget',
  imports: [MatCardModule],
  templateUrl: './user-widget.html',
  styleUrl: './user-widget.scss'
})
export class UserWidget {
  @Input({ required: true }) user!: User;
}
