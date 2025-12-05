import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GasolineraService } from '../../services/gasolinera.service';
import { Provincia } from '../../models/provincia';
import { Municipio } from '../../models/municipio';
import { Gasolinera } from '../../models/gasolinera';

@Component({
  selector: 'app-gasolinera-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gasolinera-list.component.html',
  styleUrls: ['./gasolinera-list.component.css']
})
export class GasolineraListComponent implements OnInit {
  provincias: Provincia[] = [];
  municipios: Municipio[] = [];
  gasolineras: Gasolinera[] = [];
  
  provinciaSeleccionada: string = '';
  municipioSeleccionado: string = '';
  
  cargandoProvincias: boolean = false;
  cargandoMunicipios: boolean = false;
  cargandoGasolineras: boolean = false;
  
  mostrarTablaGasolineras: boolean = false;

  constructor(private gasolineraService: GasolineraService) { }

  ngOnInit(): void {
    this.cargarProvincias();
  }

  cargarProvincias(): void {
    this.cargandoProvincias = true;
    this.gasolineraService.getProvincias().subscribe({
      next: (data) => {
        this.provincias = data;
        this.cargandoProvincias = false;
      },
      error: (error) => {
        console.error('Error al cargar provincias:', error);
        this.cargandoProvincias = false;
      }
    });
  }

  onProvinciaSeleccionada(): void {
    if (this.provinciaSeleccionada) {
      this.cargarMunicipios(this.provinciaSeleccionada);
      this.municipioSeleccionado = '';
      this.gasolineras = [];
      this.mostrarTablaGasolineras = false;
    }
  }

  cargarMunicipios(idProvincia: string): void {
    this.cargandoMunicipios = true;
    this.gasolineraService.getMunicipiosPorProvincia(idProvincia).subscribe({
      next: (data) => {
        this.municipios = data;
        this.cargandoMunicipios = false;
      },
      error: (error) => {
        console.error('Error al cargar municipios:', error);
        this.cargandoMunicipios = false;
      }
    });
  }

  onMunicipioSeleccionado(): void {
    if (this.municipioSeleccionado) {
      this.cargarGasolineras(this.municipioSeleccionado);
    }
  }

  cargarGasolineras(idMunicipio: string): void {
    this.cargandoGasolineras = true;
    this.gasolineraService.getGasolinerasPorMunicipio(idMunicipio).subscribe({
      next: (data) => {
        this.gasolineras = data;
        this.cargandoGasolineras = false;
        this.mostrarTablaGasolineras = true;
      },
      error: (error) => {
        console.error('Error al cargar gasolineras:', error);
        this.cargandoGasolineras = false;
      }
    });
  }

  getProvinciaNombre(): string {
    const provincia = this.provincias.find(p => p.IDPovincia === this.provinciaSeleccionada);
    return provincia ? provincia.Provincia : '';
  }

  getMunicipioNombre(): string {
    const municipio = this.municipios.find(m => m.IDMunicipio === this.municipioSeleccionado);
    return municipio ? municipio.Municipio : '';
  }
}