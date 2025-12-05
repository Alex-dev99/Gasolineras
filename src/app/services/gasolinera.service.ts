import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Provincia } from '../models/provincia';
import { Municipio } from '../models/municipio';
import { Gasolinera } from '../models/gasolinera';

@Injectable({
  providedIn: 'root'
})
export class GasolineraService {
  private baseUrl = 'https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes';

  constructor(private http: HttpClient) { }

  getProvincias(): Observable<Provincia[]> {
    return this.http.get<Provincia[]>(`${this.baseUrl}/Listados/Provincias/`);
  }

  getMunicipiosPorProvincia(idProvincia: string): Observable<Municipio[]> {
    return this.http.get<Municipio[]>(`${this.baseUrl}/Listados/MunicipiosPorProvincia/${idProvincia}`);
  }

  getGasolinerasPorMunicipio(idMunicipio: string): Observable<Gasolinera[]> {
    return this.http.get<Gasolinera[]>(`${this.baseUrl}/EstacionesTerrestres/FiltroMunicipio/${idMunicipio}`);
  }
}