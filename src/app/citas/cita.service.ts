import { Injectable } from '@angular/core';


// Interface de una cita
export interface Cita {


  mascota: string;

  especie: string;

  fecha: string;

  hora: string;

  motivo: string;

  estado: string;


}





@Injectable({
  providedIn: 'root'
})
export class CitaService {



  private citas: Cita[] = [];




  constructor() { }





  // Registrar nueva cita

  agregarCita(
    cita:Cita
  ):void {


    this.citas.push(cita);


  }








  // Obtener todas las citas

  obtenerCitas():Cita[] {


    return this.citas;


  }









  // Actualizar estado

  actualizarEstado(

    cita:Cita,

    nuevoEstado:string

  ):void {


    cita.estado = nuevoEstado;


  }





}