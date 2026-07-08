import { Pipe, PipeTransform } from '@angular/core';


@Pipe({
  name: 'estadoCita',
  standalone: true
})
export class EstadoCitaPipe implements PipeTransform {


  transform(estado: string): string {


    switch(estado){


      case 'Pendiente':

        return '🟡 Pendiente';



      case 'Atendida':

        return '🟢 Atendida';



      case 'Cancelada':

        return '🔴 Cancelada';



      default:

        return estado;


    }


  }


}