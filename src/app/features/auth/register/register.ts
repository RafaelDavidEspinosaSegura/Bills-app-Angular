import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class  RegisterComponent{
  name: string = '';
  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  register() {
    const user = { name: this.name, email: this.email, password: this.password };

    
    localStorage.setItem('user', JSON.stringify(user));

    alert('Usuario registrado con éxito');
    this.router.navigate(['/login']); 
  }
}
