import { Component } from '@angular/core';
import { AuthService } from '../service/auth';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.html',
  styleUrls: ['./register.css'],   
  imports: [FormsModule],          
  providers: [AuthService]
})
export class RegisterComponent {

  user = {
    username: '',
    email: '',
    password: ''
  };

 
  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

 register() {
  this.auth.register(this.user).subscribe({
    next: () => {
      alert("Registered ✅");
      this.router.navigate(['/login']);
    },
    error: () => {
      alert("Register Failed ❌");
    }
  });



}
}
    
