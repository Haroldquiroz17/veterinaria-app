import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit, OnDestroy {


  // Título principal de la aplicación
  public nombreClinica: string = 'Veterinaria PetCare';


  // Descripción del sistema
  public descripcion: string = 
    'Sistema web para gestionar mascotas, citas e historial médico de pacientes';



  constructor() {

  }



  ngOnInit(): void {

    console.log('Dashboard cargado correctamente');

  }



  ngOnDestroy(): void {

    console.log('Dashboard destruido');

  }


}