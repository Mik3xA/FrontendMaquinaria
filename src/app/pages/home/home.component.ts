import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MachineryService } from '../../services/machinery.service';
import { Machinery } from '../../interfaces/models';
import { AuthService } from '../../services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  private machineryService = inject(MachineryService);
  private authService = inject(AuthService);
  private toastr = inject(ToastrService);

  machines: Machinery[] = [];
  filteredMachines: Machinery[] = [];
  filterType = 'Todos'; 

  ngOnInit() {
    this.loadMachinery();
  }

  loadMachinery() {
    this.machineryService.getMachinery().subscribe({
      next: (data) => {
        this.machines = data;
        this.filteredMachines = data;
      },
      error: (err) => console.error(err)
    });
  }

  filterBy(type: string) {
    this.filterType = type;
    if (type === 'Todos') {
        this.filteredMachines = this.machines;
    } else {
        this.filteredMachines = this.machines.filter(m => m.listingType === type);
    }
  }

  deleteMachine(id: number | undefined) {
    if (!id) return;
    if (confirm('¿Está seguro de ELIMINAR esta máquina? Esta acción no se puede deshacer.')) {
      this.machineryService.deleteMachinery(id).subscribe({
        next: () => {
          this.toastr.success('Unidad eliminada correctamente.', 'Eliminado');
          this.loadMachinery(); 
        },
        error: (err) => {
          this.toastr.error('No se pudo eliminar la unidad.', 'Error');
        }
      });
    }
  }

  isLoggedIn() { return this.authService.isLoggedIn(); }
  isAdmin() { return this.authService.isAdmin(); }
}