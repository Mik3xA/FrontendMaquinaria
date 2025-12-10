import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RentalService } from '../../../services/rental.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-my-rentals',
  standalone: true,
  imports: [CommonModule, RouterModule, DatePipe, DecimalPipe],
  templateUrl: './my-rentals.component.html',
})
export class MyRentalsComponent implements OnInit {
  private rentalService = inject(RentalService);
  private toastr = inject(ToastrService);
  
  rentals: any[] = [];
  isLoading = true;

  ngOnInit() {
    this.loadMyRentals();
  }

  loadMyRentals() {
    this.isLoading = true;
    this.rentalService.getMyRentals().subscribe({
      next: (data) => {
        console.log("Rentas cargadas:", data);
        this.rentals = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Error cargando rentas:", err);
        this.toastr.error('No se pudo cargar el historial.', 'Error');
        this.isLoading = false;
      }
    });
  }

  devolver(id: number) {
    console.log("Intentando devolver renta ID:", id);
    
    this.rentalService.returnMachine(id).subscribe({
      next: (res) => {
        console.log("Respuesta devolución:", res);
        this.toastr.success('Equipo devuelto correctamente.', 'Listo');
        this.loadMyRentals();
      },
      error: (err) => {
        console.error("Error al devolver:", err);
        this.toastr.error('No se pudo procesar la devolución.', 'Error');
      }
    });
  }
}