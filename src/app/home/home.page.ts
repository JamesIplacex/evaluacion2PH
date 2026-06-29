import { Component } from '@angular/core';
import { CitasService } from '../services/citas.service';
import { Cita } from '../interfaces/cita';
import { ConfiguracionService } from '../services/configuracion.service';
import { IonicModule } from "@ionic/angular";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterModule],
})
export class HomePage {
  citas:Cita[]=[];

  citaRandom!:Cita;

  permitirEliminar = true;

  constructor(
    private citasService:CitasService,
    private configuracionService: ConfiguracionService){}

  async ionViewWillEnter(){
    await this.citasService.inicializar();

    this.permitirEliminar = 
      await this.configuracionService.obtenerConfiguracion();
    
    this.nuevaCita();
  }
  
  nuevaCita(): void{
    const citas = this.citasService.obtenerCitas();
    if (citas.length === 0){
      return;
    }
    this.citaRandom = this.citasService.obtenerCitaRandom();
  }

  async eliminarCitaInicio(): Promise<void>{
    this.permitirEliminar =
      await this.configuracionService.obtenerConfiguracion();

    if (!this.permitirEliminar || !this.citaRandom){
      return;
    }  
    
    await this.citasService.eliminarCita(this.citaRandom.id);
    this.nuevaCita();
  }
}   

