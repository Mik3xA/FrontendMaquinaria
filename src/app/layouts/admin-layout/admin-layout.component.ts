import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service'; 

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './admin-layout.component.html',
})
export class AdminLayoutComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  cerrarSesion() {
    this.authService.logout();
  }
}