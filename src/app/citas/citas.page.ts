import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Cita } from '../interfaces/cita';
import { CitasService } from '../services/citas.service';
import { CitaCardComponent } from '../cita-card/cita-card.component';
import { IonicModule } from "@ionic/angular";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-citas',
  templateUrl: './citas.page.html',
  styleUrls: ['./citas.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, CitaCardComponent, RouterModule]
})
export class CitasPage{

  citas:Cita[]=[];
  frase:string="";
  autor:string="";

  constructor(private citasService:CitasService){}

  async ionViewWillEnter(){
    await this.citasService.inicializar();
    this.citas = this.citasService.obtenerCitas();
  }

  async agregarCita(): Promise<void>{
    if (this.frase.trim().length < 5){
      alert("La frase debe contener almenos 5 caracteres");
      return;
    }

    if (this.autor.trim().length < 2){
      alert("El autor debe contener almenos 2 caracteres");
    }

    await this.citasService.agregarCita(this.frase, this.autor);
    
    this.citas = this.citasService.obtenerCitas();
    this.frase = '';
    this.autor = '';
  }

  async eliminarCita(id: number): Promise<void>{
    await this.citasService.eliminarCita(id);
    this.citas = this.citasService.obtenerCitas();
  }
}
