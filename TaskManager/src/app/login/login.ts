import { Component } from '@angular/core';
import { AuthService } from '../service/auth';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  user:any= {
    username: '',
    password: ''
  } 
  constructor(private auth:AuthService) {
  }
  onSubmit() {
    this.auth.login(this.user).subscribe((res) => {
      alert('Login successful!');
      console.log("Login successful:", res);
    },
    (err) => {
      alert('Login failed. Please check your credentials and try again.');
      console.error('Login failed:', err);
    });
  }

}
