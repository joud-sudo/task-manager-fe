import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { UserService } from '../user.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    RouterLink
  ],
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';

  constructor(private userService: UserService, private router: Router) { }

  onSubmit(): void {
    this.userService.login({ username: this.username, password: this.password }).subscribe(
      response => {
        // Handle successful login, e.g., store token and navigate
        console.log('Login successful', response);
        this.router.navigate(['/dashboard']).then(r => console.log(r));
      },
      error => {
        // Handle login error
        console.error('Login failed', error);
      }
    );
  }
}
