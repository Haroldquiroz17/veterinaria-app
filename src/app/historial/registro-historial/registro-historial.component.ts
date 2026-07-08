import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { HistorialService } from '../historial.service';

@Component({
  selector: 'app-registro-historial',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './registro-historial.component.html',
  styleUrl: './registro-historial.component.css'
})
export class RegistroHistorialComponent implements OnInit {



  // Datos del historial

  public mascota: string = '';

  public especie: string = '';

  public fecha: string = '';

  public diagnostico: string = '';

  public tratamiento: string = '';

  public observaciones: string = '';





  constructor(

    private historialService: HistorialService,

    private router: Router

  ) { }






  ngOnInit(): void {

    console.log(
      'Formulario de historial cargado'
    );

  }







  registrarHistorial(): void {



    const nuevoHistorial = {

      mascota: this.mascota,

      especie: this.especie,

      fecha: this.fecha,

      diagnostico: this.diagnostico,

      tratamiento: this.tratamiento,

      observaciones: this.observaciones

    };





    // Guardar historial

    this.historialService.agregarHistorial(
      nuevoHistorial
    );





    console.log(
      this.historialService.obtenerHistoriales()
    );





    alert(
      'Historial registrado correctamente 📋'
    );





    // Limpiar formulario

    this.mascota = '';

    this.especie = '';

    this.fecha = '';

    this.diagnostico = '';

    this.tratamiento = '';

    this.observaciones = '';





    // Ir a la lista

    this.router.navigate([
      '/lista-historial'
    ]);

  }



}