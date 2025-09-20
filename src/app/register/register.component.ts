import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  userdata = {
    username: '',
    password: '',
    mobno: '',
    email: '',
    usertype: ''
  };

  message: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  registerUser() {
    this.http.post<any>('http://127.0.0.1:8000/registeruser/', this.userdata)
      .subscribe(
        res => {
          if (res.message === 'User registered successfully') {
            this.router.navigate(['/login']);
          } else {
            this.message = res.error || 'Registration failed';
          }
        },
        err => {
          this.message = err.error.error || 'Registration failed';
        }
      );
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
