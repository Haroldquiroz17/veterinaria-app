import { Injectable } from '@angular/core';


// Interface del historial

export interface Historial {

  mascota: string;

  especie: string;

  fecha: string;

  diagnostico: string;

  tratamiento: string;

  observaciones: string;

}



@Injectable({
  providedIn: 'root'
})
export class HistorialService {



  // Lista de historiales

  private historiales: Historial[] = [];



  constructor() { }





  // Registrar historial

  agregarHistorial(
    historial: Historial
  ): void {

    this.historiales.push(historial);

  }





  // Obtener historiales

  obtenerHistoriales(): Historial[] {

    return this.historiales;

  }





  // Buscar historial por mascota

  buscarPorMascota(
    nombreMascota: string
  ): Historial[] {

    return this.historiales.filter(

      historial =>

        historial.mascota
          .toLowerCase()
          .includes(nombreMascota.toLowerCase())

    );

  }

}