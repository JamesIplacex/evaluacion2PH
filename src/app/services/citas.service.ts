import { Injectable } from "@angular/core";
import { Cita } from "../interfaces/cita";
import { SqliteService } from "./sqlite.service";

@Injectable({
    providedIn: 'root'
})

export class CitasService{
    private citas:Cita[]=[];
    private sqliteDisponible = false;

    constructor(private sqlService: SqliteService){}

    async inicializar(): Promise<void>{
        try{
            await this.sqlService.iniciarBaseDatos();

            this.sqliteDisponible = true;

            this.citas = await this.sqlService.obtenerCitas();

            if (this.citas.length === 0){
                await this.sqlService.insertarCita(
                    'Si buscas la perfeccion nunca estaras contento',
                    'Leo Tolstoy'
                );
                await this.sqlService.insertarCita(
                    'Un hombre solitario es una bestia o un dios',
                    'Aristoteles'
                );
                await this.sqlService.insertarCita(
                    'Solo se que nada se',
                    'Socrates'
                );

                this.citas = await this.sqlService.obtenerCitas();
        }

    }catch (error){
        this.sqliteDisponible = false;
        
        console.log('SQLite no disponible en navegado, usando datos locales', error);
        
        if (this.citas.length === 0){
            this.citas = [
                {
                    id: 1,
                    frase: 'Si buscas la perfeccion nunca estaras contento',
                    autor: 'Leo Tolstoy'
                },
                {
            
                    id: 2,
                    frase: 'Un hombre solitario es una bestia o un dios',
                    autor: 'Aristoteles'
                },
                {
            
                    id: 3,
                    frase: 'Solo se que nada se',
                    autor: 'Socrates'
                }
            ];
        }
    }
    }
    
    obtenerCitas():Cita[]{
        return this.citas;
    }

    obtenerCitaRandom():Cita{
        const indice = Math.floor(Math.random() * this.citas.length);
        return this.citas[indice];
    }

    async agregarCita(frase: string, autor: string): Promise<void>{
        if (this.sqliteDisponible){
            await this.sqlService.insertarCita(frase, autor);
            this.citas = await this.sqlService.obtenerCitas();
        } else {
            const nueva: Cita = {
                id: Date.now(),
                frase: frase,
                autor: autor
            };
            this.citas.push(nueva);
        }
    }

    async eliminarCita(id: number): Promise<void>{
        if (this.sqliteDisponible){
            await this.sqlService.eliminarCita(id);
            this.citas = await this.sqlService.obtenerCitas();
        } else {
            this.citas = this.citas.filter(cita => cita.id !== id);
        }
    }
}
