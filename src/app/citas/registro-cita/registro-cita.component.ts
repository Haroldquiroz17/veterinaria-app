import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { CitaService } from '../cita.service';



@Component({
  selector: 'app-registro-cita',
  standalone:true,
  imports:[
    FormsModule,
    RouterLink
  ],
  templateUrl:'./registro-cita.component.html',
  styleUrl:'./registro-cita.component.css'
})
export class RegistroCitaComponent implements OnInit {



  public mascota:string='';

  public especie:string='';

  public fecha:string='';

  public hora:string='';

  public motivo:string='';

  public estado:string='Pendiente';





  constructor(

    private citaService:CitaService,

    private router:Router

  ){}





  ngOnInit():void{


    console.log(
      'Formulario cita cargado'
    );


  }







  registrarCita():void{



    const nuevaCita = {


      mascota:this.mascota,

      especie:this.especie,

      fecha:this.fecha,

      hora:this.hora,

      motivo:this.motivo,

      estado:this.estado


    };







    this.citaService.agregarCita(
      nuevaCita
    );






    alert(
      'Cita registrada correctamente 📅'
    );






    this.mascota='';

    this.especie='';

    this.fecha='';

    this.hora='';

    this.motivo='';

    this.estado='Pendiente';





    this.router.navigate([
      '/lista-citas'
    ]);



  }





}