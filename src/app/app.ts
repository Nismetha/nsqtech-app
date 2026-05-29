import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Dashboard } from './dashboard/dashboard';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    Dashboard
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  user = {
    userid: '',
    password: '',
    role: ''
  };

  isLoggedIn = false;

  constructor(private http: HttpClient) {}

  onLogin() {

    if (
      !this.user.userid ||
      !this.user.password ||
      !this.user.role
    ) {
      alert('Please fill all fields');
      return;
    }

    this.http.post(
      'http://localhost:3000/login',
      {
        userid: this.user.userid,
        password: this.user.password
      }
    ).subscribe((response: any) => {

      if (response.success) {

        localStorage.setItem('userid', response.user.userid);
        localStorage.setItem('role', response.user.role);

        this.isLoggedIn = true;

        alert('Login Successful');

      } else {
        alert(response.message);
      }

    }, (error: any) => {
      console.error(error);
      alert('Server connection failed');
    });

  }
}