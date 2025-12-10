import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MachineryService } from '../../../services/machinery.service';
import { Machinery } from '../../../interfaces/models';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventory.component.html',
})
export class InventoryComponent {
  private machineryService = inject(MachineryService);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  isSaving = false;

  machine: Machinery = {
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
    category: '',
    listingType: 'Renta',
    isPromotion: false
  };

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.machine.imageUrl = e.target.result; 
      };
      reader.readAsDataURL(file);
    }
  }

  saveMachine() {
    if (!this.machine.name || !this.machine.category || this.machine.price <= 0) {
      this.toastr.warning('Faltan datos importantes. Verifique nombre, categoría y precio.');
      return; 
    }

    this.isSaving = true;

    this.machineryService.createMachinery(this.machine).subscribe({
      next: (res) => {
        this.toastr.success('Unidad guardada exitosamente.');
        this.isSaving = false;
        this.router.navigate(['/admin/dashboard']); 
      },
      error: (err) => {
        console.error(err);
        this.isSaving = false;
        
        if (err.status === 401) this.toastr.error('Error: Sesión vencida. Inicie sesión de nuevo.');
        else if (err.status === 403) this.toastr.error('Error: No tiene permisos de Administrador.');
        else this.toastr.error('Error del servidor. Verifique la conexión.');
      }
    });
  }
}