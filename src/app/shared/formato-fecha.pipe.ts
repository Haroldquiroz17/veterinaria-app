import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatoFecha',
  standalone: true
})
export class FormatoFechaPipe implements PipeTransform {


  transform(fecha: string): string {


    if(!fecha){

      return '';

    }



    const partes = fecha.split('-');


    const año = partes[0];

    const mes = Number(partes[1]);

    const dia = partes[2];



    const meses = [

      'Enero',
      'Febrero',
      'Marzo',
      'Abril',
      'Mayo',
      'Junio',
      'Julio',
      'Agosto',
      'Septiembre',
      'Octubre',
      'Noviembre',
      'Diciembre'

    ];



    return `${dia} de ${meses[mes - 1]} de ${año}`;


  }


}