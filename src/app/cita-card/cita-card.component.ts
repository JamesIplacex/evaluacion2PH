import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Cita } from '../interfaces/cita';

@Component({
  selector: 'app-cita-card',
  templateUrl: './cita-card.component.html',
  styleUrls: ['./cita-card.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class CitaCardComponent{

  @Input()
  cita!: Cita;

  @Output()
  eliminar = new EventEmitter<number>();

  eliminarCita(): void{
    this.eliminar.emit(this.cita.id);
  }
}
