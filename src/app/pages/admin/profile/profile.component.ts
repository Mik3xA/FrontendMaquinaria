import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service'; 
import { ToastrService } from 'ngx-toastr'; 
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
})
export class ProfileComponent {
  private authService = inject(AuthService);
  private toastr = inject(ToastrService);
  private router = inject(Router);
  showCurrentPass = false;
  showNewPass = false;
  showConfirmPass = false;
  
  isLoading = false;

  passwords = {
    current: '',
    new: '',
    confirm: ''
  };

  toggleCurrentPass() { this.showCurrentPass = !this.showCurrentPass; }
  toggleNewPass() { this.showNewPass = !this.showNewPass; }
  toggleConfirmPass() { this.showConfirmPass = !this.showConfirmPass; }

  updatePassword() {
    if (!this.passwords.current || !this.passwords.new || !this.passwords.confirm) {
      this.toastr.warning('Llene todos los campos, pariente.', 'Faltan Datos');
      return;
    }

    if (this.passwords.new !== this.passwords.confirm) {
      this.toastr.error('Las contraseñas nuevas no coinciden.', 'Error');
      return;
    }

    if (this.passwords.new.length < 6) {
      this.toastr.warning('La contraseña debe tener mínimo 6 caracteres.', 'Seguridad');
      return;
    }
    this.isLoading = true;
    this.authService.changePassword(this.passwords.current, this.passwords.new).subscribe({
      next: () => {
        this.isLoading = false;
        this.toastr.success('Contraseña actualizada. Inicie sesión de nuevo.', '¡Listo!');
        this.passwords = { current: '', new: '', confirm: '' };
        setTimeout(() => {
            this.authService.logout(); 
        }, 1500);
      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
        const mensaje = err.error?.message || 'Error al actualizar. Verifique sus datos.';
        this.toastr.error(mensaje, 'Error');
      }
    });
  }
}