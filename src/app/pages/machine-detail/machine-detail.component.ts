import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Machinery } from '../../interfaces/models';
import { AuthService } from '../../services/auth.service';
import { MachineryService } from '../../services/machinery.service';
import { RentalService } from '../../services/rental.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-machine-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, DecimalPipe],
  templateUrl: './machine-detail.component.html',
})
export class MachineDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private machineryService = inject(MachineryService);
  private rentalService = inject(RentalService);
  private toastr = inject(ToastrService);
  private authService = inject(AuthService); 

  machine: Machinery | null = null;
  isLoading = true;

  startDateStr = '';
  endDateStr = '';
  days = 0;
  totalPrice = 0;
  minDate = new Date().toISOString().split('T')[0];

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.loadMachine(Number(id));
  }

  loadMachine(id: number) {
    this.machineryService.getMachineById(id).subscribe({
      next: (data) => {
        this.machine = data;
        this.isLoading = false;
        this.calcular();
      },
      error: (err) => {
        this.isLoading = false;
        this.toastr.error('Máquina no encontrada.');
        this.router.navigate(['/']);
      }
    });
  }

  calcular() {
    if (!this.startDateStr || !this.endDateStr || !this.machine) {
        this.resetCalc();
        return;
    }
    
    const start = new Date(this.startDateStr);
    const end = new Date(this.endDateStr);
    const today = new Date();
    today.setHours(0,0,0,0);
    const startLocal = new Date(start.getTime() + start.getTimezoneOffset() * 60000);
    
    if (startLocal < today) {
        this.toastr.warning('No se puede rentar en el pasado, pariente.', 'Fecha Inválida');
        this.startDateStr = ''; 
        this.resetCalc();
        return;
    }
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    
    if (diffDays <= 0) {
        this.days = 0;
        this.totalPrice = 0;
    } else {
        this.days = diffDays;
        this.totalPrice = this.days * this.machine.price;
    }
  }

  resetCalc() {
    this.days = 0;
    this.totalPrice = 0;
  }

  abrirModal() {
    if (!this.authService.isLoggedIn()) {
        this.toastr.info('Inicie sesión para rentar.', 'Atención');
        this.router.navigate(['/login']);
        return;
    }
    this.calcular();
    
    if (!this.startDateStr || !this.endDateStr) {
         this.toastr.warning('Seleccione las fechas primero.', 'Faltan Datos');
         return;
    }

    if (this.days <= 0) {
      this.toastr.error('La fecha de devolución debe ser después del inicio.', 'Fechas Inválidas');
      return;
    }
    
    const modal = document.getElementById('confirm_modal') as any;
    if (modal) modal.showModal();
  }

  confirmarRenta() {
    const request = {
        machineryId: this.machine?.id,
        startDate: this.startDateStr,
        endDate: this.endDateStr
    };
  
    this.rentalService.rentMachinery(request).subscribe({
      next: () => {
          const modal = document.getElementById('confirm_modal') as any;
          if (modal) modal.close();
          
          this.toastr.success('¡Trato Hecho! Redirigiendo...', 'Éxito');
          setTimeout(() => {
              this.router.navigate(['/mis-rentas']);
          }, 1000);
      },
      error: (err) => {
          console.error(err);
          const modal = document.getElementById('confirm_modal') as any;
          if (modal) modal.close();
          const msg = err.error?.message || 'Error al procesar la renta.';
          this.toastr.error(msg, 'No Disponible');
      }
    });
  }

  isLoggedIn() { return this.authService.isLoggedIn(); }
}