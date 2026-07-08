import { Directive, ElementRef, Input, OnChanges } from '@angular/core';


@Directive({
  selector: '[appResaltarCita]',
  standalone: true
})
export class ResaltarCitaDirective implements OnChanges {


  @Input() appResaltarCita: string | undefined = '';



  constructor(
    private elemento: ElementRef
  ) { }





  ngOnChanges(): void {



    const estado =
    this.appResaltarCita;



    const tarjeta =
    this.elemento.nativeElement;





    if(estado === 'Pendiente'){


      tarjeta.style.backgroundColor =
      '#fff3cd';


      tarjeta.style.border =
      '2px solid #ffc107';


    }





    else if(estado === 'Atendida'){


      tarjeta.style.backgroundColor =
      '#d1e7dd';


      tarjeta.style.border =
      '2px solid #198754';


    }





    else if(estado === 'Cancelada'){


      tarjeta.style.backgroundColor =
      '#f8d7da';


      tarjeta.style.border =
      '2px solid #dc3545';


    }



  }



}