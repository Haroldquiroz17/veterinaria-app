import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { CitaService, Cita } from '../cita.service';

// DIRECTIVA
import { ResaltarCitaDirective } from '../../shared/resaltar-cita.directive';

// PIPE ESTADO
import { EstadoCitaPipe } from '../../shared/estado-cita.pipe';

// PIPE FECHA
import { FormatoFechaPipe } from '../../shared/formato-fecha.pipe';



@Component({
  selector: 'app-lista-citas',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    ResaltarCitaDirective,
    EstadoCitaPipe,
    FormatoFechaPipe
  ],
  templateUrl: './lista-citas.component.html',
  styleUrl: './lista-citas.component.css'
})
export class ListaCitasComponent implements OnInit {



  public citas: Cita[] = [];

  public textoBusqueda: string = '';





  // VARIABLES CALENDARIO

  public fechaActual: Date = new Date();

  public mesActual: string = '';

  public diasMes: number[] = [];






  constructor(
    private citaService: CitaService
  ) {}







  ngOnInit(): void {



    this.citas =
    this.citaService.obtenerCitas();



    this.generarCalendario();




    console.log(
      "Citas cargadas:",
      this.citas
    );



  }









  // FILTRAR CITAS


  get citasFiltradas(): Cita[] {



    if(!this.textoBusqueda.trim()){


      return this.citas;


    }






    return this.citas.filter(



      cita =>

      cita.mascota
      .toLowerCase()
      .includes(

        this.textoBusqueda.toLowerCase()

      )


    );



  }













  // CAMBIAR ESTADO


  cambiarEstado(
    cita:Cita
  ):void {



    this.citaService.actualizarEstado(

      cita,

      cita.estado

    );



    console.log(
      "Estado actualizado",
      cita
    );


  }













  // GENERAR CALENDARIO


  generarCalendario():void {



    const año =

    this.fechaActual.getFullYear();





    const mes =

    this.fechaActual.getMonth();







    this.mesActual =


    this.fechaActual.toLocaleDateString(

      'es-ES',

      {

        month:'long',

        year:'numeric'

      }


    );









    const cantidadDias =


    new Date(

      año,

      mes + 1,

      0

    ).getDate();








    this.diasMes = [];





    for(

      let dia = 1;

      dia <= cantidadDias;

      dia++

    ){


      this.diasMes.push(dia);


    }



  }













  // BUSCAR CITA DEL DIA


  obtenerCitaDia(

    dia:number

  ):Cita | undefined {



    return this.citas.find(


      cita => {



        const fechaCita =

        new Date(cita.fecha);






        return (

          fechaCita.getDate()

          ===

          dia


          &&



          fechaCita.getMonth()

          ===

          this.fechaActual.getMonth()


        );



      }


    );



  }













  // ICONO SEGÚN ESPECIE


  obtenerIconoMascota(

    especie:string

  ):string {



    switch(especie){



      case 'Perro':

        return '🐶';



      case 'Gato':

        return '🐱';



      case 'Otro':

        return '🐾';



      default:

        return '🐾';



    }



  }





}