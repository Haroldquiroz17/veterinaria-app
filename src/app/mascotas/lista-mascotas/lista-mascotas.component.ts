import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { MascotasService, Mascota } from '../mascota.service';

@Component({
  selector: 'app-lista-mascotas',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './lista-mascotas.component.html',
  styleUrl: './lista-mascotas.component.css'
})
export class ListaMascotasComponent implements OnInit {

  public mascotas: Mascota[] = [];

  public textoBusqueda: string = '';

  constructor(
    private mascotasService: MascotasService
  ) { }

  ngOnInit(): void {

    this.mascotas = this.mascotasService.obtenerMascotas();

  }

  get mascotasFiltradas(): Mascota[] {

    return this.mascotas.filter(mascota =>

      mascota.nombre
        .toLowerCase()
        .includes(this.textoBusqueda.toLowerCase())

    );

  }

}