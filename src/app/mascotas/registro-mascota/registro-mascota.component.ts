import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { MascotasService } from '../mascota.service';


@Component({
  selector: 'app-registro-mascota',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './registro-mascota.component.html',
  styleUrl: './registro-mascota.component.css'
})
export class RegistroMascotaComponent implements OnInit {


  // Datos de la mascota

  public nombreMascota: string = '';
  public especie: string = '';
  public raza: string = '';
  public edad: number = 0;
  public sexo: string = '';



  // Datos del propietario

  public nombrePropietario: string = '';
  public telefono: string = '';
  public correo: string = '';





  constructor(

    private mascotasService: MascotasService,
    private router: Router

  ) { }





  ngOnInit(): void {


    console.log(
      'Formulario de registro de mascota cargado'
    );


  }






  registrarMascota(): void {



    const nuevaMascota = {


      nombre: this.nombreMascota,
      especie: this.especie,
      raza: this.raza,
      edad: this.edad,
      sexo: this.sexo,


      propietario: this.nombrePropietario,
      telefono: this.telefono,
      correo: this.correo


    };





    // Guardar mascota en el Service

    this.mascotasService.agregarMascota(
      nuevaMascota
    );





    console.log(
      'Mascota registrada correctamente'
    );



    console.log(
      this.mascotasService.obtenerMascotas()
    );





    alert(
      'Mascota registrada correctamente 🐶'
    );






    // Limpiar formulario


    this.nombreMascota = '';

    this.especie = '';

    this.raza = '';

    this.edad = 0;

    this.sexo = '';



    this.nombrePropietario = '';

    this.telefono = '';

    this.correo = '';






    // Redirigir automáticamente a la lista

    this.router.navigate([
      '/lista-mascotas'
    ]);



  }



}