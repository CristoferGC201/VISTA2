import { Component } from '@angular/core';
import { TarjetaComponent } from '../tarjeta/tarjeta.component';
import { Card } from '../../interfaces/card';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgModel } from '@angular/forms';




@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [TarjetaComponent, CommonModule, FormsModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {

  pasteles:Card[]=[
    {
      imagen: 'assets/Audifonos.jpg',
      titulo: 'PSP',
      descripcion: 'Audifonos',
      ingredientes: ["Excelente sonido","Edicion especial","con cable"]
    },
    {
      imagen: 'assets/rocket.jpg',
      titulo: 'Rocket League',
      descripcion: 'Se vende',
      ingredientes: ['Disco fisico','PSP Edicion especial','Cosas extras']

    },
  ];

  formularioVisible:boolean=false;

  nombreProducto:string='';
  descripcion:string='';
  imagen:string='';

  indiceSeleccionado:number=0;   

  flipFormulario(){
    this.formularioVisible=!this.formularioVisible;
  }

  agregarProducto(){
    console.log("El nombre es: " + this.nombreProducto);
    console.log("La descripcion es: " + this.descripcion);
    console.log("La imagen es: " + this.imagen);
  }

  recibirValor(valorRecibido:number){
    this.indiceSeleccionado=valorRecibido;
    console.log("El indice seleccionado fue: " + valorRecibido);
  }


}
