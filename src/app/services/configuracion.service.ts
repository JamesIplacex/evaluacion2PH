import { Injectable } from "@angular/core";
import { Preferences } from "@capacitor/preferences";

@Injectable({
    providedIn: 'root'
})

export class ConfiguracionService {
    private readonly KEY = 'permitirEliminar';

    constructor(){}

    async guardarConfiguracion(valor: boolean): Promise<void> {
        await Preferences.set({
            key: this.KEY,
            value: JSON.stringify(valor)
        });
    }

    async obtenerConfiguracion(): Promise<boolean> {
        const { value } = await Preferences.get({
            key: this.KEY
        });

        console.log('Valor leido de Preferecnes:', value)

        if ( value === null) {
            return true;
        }
        return JSON.parse(value);
    }
}