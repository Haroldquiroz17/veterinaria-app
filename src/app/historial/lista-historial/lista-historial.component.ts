import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  HistorialService,
  Historial
} from '../historial.service';

@Component({
  selector: 'app-lista-historial',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './lista-historial.component.html',
  styleUrl: './lista-historial.component.css'
})
export class ListaHistorialComponent implements OnInit {



  // Lista de historiales

  public historiales: Historial[] = [];



  // Buscador

  public textoBusqueda: string = '';





  constructor(

    private historialService: HistorialService

  ) { }






  ngOnInit(): void {



    this.historiales =

    this.historialService.obtenerHistoriales();



    console.log(

      'Historiales cargados:',

      this.historiales

    );



  }








  // Filtrar historiales

  get historialesFiltrados(): Historial[] {



    if (!this.textoBusqueda.trim()) {

      return this.historiales;

    }



    return this.historiales.filter(

      historial =>

      historial.mascota

      .toLowerCase()

      .includes(

        this.textoBusqueda.toLowerCase()

      )

    );



  }



}