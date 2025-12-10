import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './public-layout.component.html',
})
export class PublicLayoutComponent {
  authService = inject(AuthService);
  router = inject(Router);
  private toastr = inject(ToastrService);

  showCurrentPass = false;
  showNewPass = false;
  showConfirmPass = false;
  
  isLoading = false;

  passwords = {
    current: '',
    new: '',
    confirm: ''
  };

  isLoggedIn() { return this.authService.isLoggedIn(); }
  logout() { this.authService.logout(); }
  getUserName() { return this.authService.getUserName(); }

  toggleCurrentPass() { this.showCurrentPass = !this.showCurrentPass; }
  toggleNewPass() { this.showNewPass = !this.showNewPass; }
  toggleConfirmPass() { this.showConfirmPass = !this.showConfirmPass; }

  openSettingsModal() {
    this.passwords = { current: '', new: '', confirm: '' };
    const modal = document.getElementById('user_settings_modal') as any;
    if (modal) modal.showModal();
  }

  updatePassword() {
    if (!this.passwords.current || !this.passwords.new || !this.passwords.confirm) {
      this.toastr.warning('Todos los campos son obligatorios.', 'Atención');
      return;
    }
    if (this.passwords.new !== this.passwords.confirm) {
      this.toastr.error('Las contraseñas nuevas no coinciden.', 'Error');
      return;
    }
    if (this.passwords.new.length < 6) {
        this.toastr.warning('Mínimo 6 caracteres.', 'Seguridad');
        return;
    }

    this.isLoading = true;
    this.authService.changePassword(this.passwords.current, this.passwords.new).subscribe({
        next: () => {
            this.isLoading = false;
            
            const modal = document.getElementById('user_settings_modal') as any;
            if (modal) modal.close();

            this.toastr.success('Contraseña actualizada. Inicie sesión de nuevo.', '¡Éxito!');
            this.passwords = { current: '', new: '', confirm: '' };
            setTimeout(() => {
                this.authService.logout();
            }, 1500);
        },
        error: (err) => {
            this.isLoading = false;
            console.error(err);
            this.toastr.error(err.error?.message || 'La contraseña actual es incorrecta.', 'Error');
        }
    });
  }
}