import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  authService = inject(AuthService);
  router = inject(Router);

  email = '';
  password = '';
  errorMessage = '';
  showPassword = false;

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onLogin() {
    const creds = { email: this.email, password: this.password };
    
    this.authService.login(creds).subscribe({
      next: () => {
        if (this.authService.isAdmin()) {
            this.router.navigate(['/admin/inventory']);
        } else {
            this.router.navigate(['/']);
        }
      },
      error: (err) => {
        this.errorMessage = 'Correo o contraseña incorrectos.';
        console.error(err);
      }
    });
  }
}