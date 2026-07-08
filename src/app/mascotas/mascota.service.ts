import { Injectable } from '@angular/core';

export interface Mascota {

  nombre: string;
  especie: string;
  raza: string;
  edad: number;
  sexo: string;

  propietario: string;
  telefono: string;
  correo: string;

}


@Injectable({
  providedIn: 'root'
})
export class MascotasService {


  private mascotas: Mascota[] = [];


  constructor() { }



  agregarMascota(mascota: Mascota){

    this.mascotas.push(mascota);

  }



  obtenerMascotas(){

    return this.mascotas;

  }


}