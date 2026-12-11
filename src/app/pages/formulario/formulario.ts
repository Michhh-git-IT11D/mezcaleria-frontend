import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MezcalService } from '../../services/mezcal';

@Component({
  selector: 'app-formulario',
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class Formulario implements OnInit {
  mezcales = signal<any[]>([]);

  nuevoMezcal = {
    nombre: '',
    tipo_agave: '',
    grados_alcohol: 45,
    volumen_ml: 750,
    precio: 0,
    stock: 10
  };

  constructor(private mezcalService: MezcalService) {}

  ngOnInit(): void {
    this.cargarMezcales();
  }

  cargarMezcales(): void {
    this.mezcalService.obtenerMezcales().subscribe({
      next: (data) => this.mezcales.set(data),
      error: (err) => console.error('Error al obtener catálogo:', err)
    });
  }

  guardarMezcal(): void {
    this.mezcalService.agregarMezcal(this.nuevoMezcal).subscribe({
      next: () => {
        this.cargarMezcales();
        this.nuevoMezcal = {
          nombre: '',
          tipo_agave: '',
          grados_alcohol: 45,
          volumen_ml: 750,
          precio: 0,
          stock: 10
        };
      },
      error: (err) => console.error('Error al guardar:', err)
    });
  }
}