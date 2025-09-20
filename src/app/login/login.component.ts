import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  user = { username: '', password: '' };
  message = '';

  constructor(private http: HttpClient, private router: Router) {}

 // login.component.ts
loginUser() {
  this.http.post<any>('http://127.0.0.1:8000/loginUser/', this.user).subscribe({
    next: (res) => {
      this.message = res.message || 'Login successful!';

      // Redirect based on usertype
      if (res.usertype === 'admin') {
        this.router.navigate(['/users']);
      } else if (res.usertype === 'user') {
        this.router.navigate(['/products']);
      } else {
        this.message = 'Unknown user role';
      }
    },
    error: (err) => this.message = err.error?.error || 'Login failed!'
  });
}

  

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
