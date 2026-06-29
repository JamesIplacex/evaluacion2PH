import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ConfiguracionService } from '../services/configuracion.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.page.html',
  styleUrls: ['./configuracion.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterModule]
})
export class ConfiguracionPage {
  permitirEliminar = true;
  
  constructor(private configuracionService: ConfiguracionService){}

  async ionViewWillEnter(){
    this.permitirEliminar  = 
    await this.configuracionService.obtenerConfiguracion();
  }

  async guardarConfiguracion(valor: boolean){
    console.log('Guardando:', this.permitirEliminar)
    this.permitirEliminar = valor;
    await this.configuracionService.guardarConfiguracion
    (valor);
  }
}
