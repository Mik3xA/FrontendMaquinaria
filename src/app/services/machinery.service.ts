import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Machinery } from '../interfaces/models';

@Injectable({
  providedIn: 'root'
})
export class MachineryService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/Machinery';

  getMachinery() {
    return this.http.get<Machinery[]>(this.apiUrl);
  }

  getMachineById(id: number) {
    return this.http.get<Machinery>(`${this.apiUrl}/${id}`);
  }

  createMachinery(machine: Machinery) {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    
    return this.http.post<Machinery>(this.apiUrl, machine, { headers });
  }

  deleteMachinery(id: number) {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.delete(`${this.apiUrl}/${id}`, { headers });
  }
}