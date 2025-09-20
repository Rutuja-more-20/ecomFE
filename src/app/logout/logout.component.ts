import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.css']
})
export class LogoutComponent {
  constructor(private http: HttpClient, private router: Router) {}

  logout() {
    this.http.post('http://127.0.0.1:8000/logoutUser/', {}).subscribe({
      next: res => {
        console.log(res);
        // Redirect directly to login page after logout
        this.router.navigate(['/login']);
      },
      error: err => {
        console.error('Logout failed', err);
      }
    });
  }  
}
