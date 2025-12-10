import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MachineryService } from '../../../services/machinery.service';
import { Machinery } from '../../../interfaces/models';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, DecimalPipe],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  private machineryService = inject(MachineryService);
  private toastr = inject(ToastrService);

  machines: Machinery[] = [];
  isLoading = true;
  idToDelete: number | null = null; 

  ngOnInit() {
    this.loadMachines();
  }

  loadMachines() {
    this.machineryService.getMachinery().subscribe({
      next: (data) => {
        this.machines = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.toastr.error('No se pudo cargar el inventario.');
      }
    });
  }

  confirmarBorrado(id: number | undefined) {
    if (!id) return;
    this.idToDelete = id;
    const modal = document.getElementById('delete_modal') as HTMLDialogElement;
    if (modal) modal.showModal();
  }

  borrar() {
    if (!this.idToDelete) return;

    this.machineryService.deleteMachinery(this.idToDelete).subscribe({
      next: () => {
        const modal = document.getElementById('delete_modal') as HTMLDialogElement;
        if (modal) modal.close();
        
        this.toastr.success('Unidad eliminada correctamente.', 'Eliminado');
        this.loadMachines();
        this.idToDelete = null;
      },
      error: (err) => {
        this.toastr.error('No se pudo eliminar.', 'Error');
        const modal = document.getElementById('delete_modal') as HTMLDialogElement;
        if (modal) modal.close();
      }
    });
  }
}