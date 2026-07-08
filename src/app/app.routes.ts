import { Routes } from '@angular/router';

import { DashboardComponent } from './dashboard/dashboard.component';


// =====================
// MASCOTAS
// =====================

import { RegistroMascotaComponent } from './mascotas/registro-mascota/registro-mascota.component';
import { ListaMascotasComponent } from './mascotas/lista-mascotas/lista-mascotas.component';


// =====================
// CITAS
// =====================

import { RegistroCitaComponent } from './citas/registro-cita/registro-cita.component';
import { ListaCitasComponent } from './citas/lista-citas/lista-citas.component';


// =====================
// HISTORIAL
// =====================

import { RegistroHistorialComponent } from './historial/registro-historial/registro-historial.component';
import { ListaHistorialComponent } from './historial/lista-historial/lista-historial.component';



export const routes: Routes = [

  // =====================
  // INICIO
  // =====================

  {
    path: '',
    component: DashboardComponent
  },



  // =====================
  // MASCOTAS
  // =====================

  {
    path: 'registro-mascota',
    component: RegistroMascotaComponent
  },

  {
    path: 'lista-mascotas',
    component: ListaMascotasComponent
  },



  // =====================
  // CITAS
  // =====================

  {
    path: 'registro-cita',
    component: RegistroCitaComponent
  },

  {
    path: 'lista-citas',
    component: ListaCitasComponent
  },



  // =====================
  // HISTORIAL
  // =====================

  {
    path: 'registro-historial',
    component: RegistroHistorialComponent
  },

  {
    path: 'lista-historial',
    component: ListaHistorialComponent
  },



  // =====================
  // RUTA NO ENCONTRADA
  // =====================

  {
    path: '**',
    redirectTo: ''
  }

];