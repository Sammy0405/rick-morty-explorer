import { Injectable, signal } from '@angular/core';

// Interfaces que definen la forma de los datos de la API
export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  origin: { name: string };
  location: { name: string };
  image: string;
}

export interface Episode {
  id: number;
  name: string;
  air_date: string;
  episode: string;
}

export interface Location {
  id: number;
  name: string;
  type: string;
  dimension: string;
}

// Los tipos de recursos que puede mostrar la app
export type ResourceType = 'character' | 'episode' | 'location';

@Injectable({
  providedIn: 'root'
})
export class RickMortyService {

  // Signal que guarda qué recurso está activo
  activeResource = signal<ResourceType>('character');

  // Signal que guarda el filtro de status activo
  activeStatus = signal<string>('');

  // Signal que guarda los datos que muestra la tabla
  rows = signal<Record<string, unknown>[]>([]);

  // Signal que indica si está cargando
  loading = signal<boolean>(false);

  // Signal que guarda el mensaje de error si falla
  error = signal<string | null>(null);

  // Signal que guarda el registro seleccionado para ver detalle
  selectedRow = signal<unknown>(null);

  // Cambia el recurso activo y reinicia el filtro
  setResource(resource: ResourceType) {
    this.activeResource.set(resource);
    this.activeStatus.set('');
    this.fetchData();
  }

  // Cambia el filtro de status
  setStatus(status: string) {
    this.activeStatus.set(status);
    this.fetchData();
  }

  // Hace la petición a la API
  async fetchData() {
    this.loading.set(true);
    this.error.set(null);

    try {
      const resource = this.activeResource();
      const status = this.activeStatus();

      // Construimos la URL según el recurso y filtro activo
      let url = `https://rickandmortyapi.com/api/${resource}`;
      if (status) {
        url += `?status=${status}`;
      }

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Error al cargar los datos');
      }

      const data = await response.json();
      this.rows.set(data.results as Record<string, unknown>[] ?? []);

    } catch (err) {
      this.error.set('No se pudieron cargar los datos. Intenta de nuevo.');
      this.rows.set([]);
    } finally {
      // Esto se ejecuta siempre, haya error o no
      this.loading.set(false);
    }
  }
}