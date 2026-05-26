import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';

  constructor(private router: Router) {}

  login() {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      if (user.email === this.username && user.password === this.password) {
        alert('Login exitoso');
        localStorage.setItem('isLoggedIn', 'true');
        this.router.navigate(['/expenses']); 
      } else {
        alert('Usuario o contraseña incorrectos');
      }
    } else {
      alert('No hay usuarios registrados');
    }
  }
  
}
