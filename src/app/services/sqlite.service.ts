import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { Cita } from '../interfaces/cita';

@Injectable({
  providedIn: 'root'
})
export class SqliteService {

  private sqlite: SQLiteConnection;
  private db!: SQLiteDBConnection;
  private readonly DB_NAME = 'citasdb';

  constructor() {
    this.sqlite = new SQLiteConnection(CapacitorSQLite);
  }

  async iniciarBaseDatos(): Promise<void> {
    this.db = await this.sqlite.createConnection(
      this.DB_NAME,
      false,
      'no-encryption',
      1,
      false
    );

    await this.db.open();

    await this.db.execute(`
      CREATE TABLE IF NOT EXISTS citas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        frase TEXT NOT NULL,
        autor TEXT NOT NULL
      );
    `);
  }

  async insertarCita(frase: string, autor: string): Promise<void> {
    const sql = 'INSERT INTO citas (frase, autor) VALUES (?, ?)';
    await this.db.run(sql, [frase, autor]);
  }

  async obtenerCitas(): Promise<Cita[]> {
    const resultado = await this.db.query('SELECT * FROM citas');

    if (resultado.values) {
      return resultado.values as Cita[];
    }

    return [];
  }

  async eliminarCita(id: number): Promise<void> {
    const sql = 'DELETE FROM citas WHERE id = ?';
    await this.db.run(sql, [id]);
  }
}