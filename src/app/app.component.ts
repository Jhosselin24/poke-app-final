import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'] // <--- Cambia .css por .scss
})

export class AppComponent {
  searchName: string = '';
  pokemonData: any = null;
  error: boolean = false;

  constructor(private http: HttpClient) {}

  buscarPokemon() {
    if (!this.searchName) return;
    const url = `https://pokeapi.co/api/v2/pokemon/${this.searchName.toLowerCase()}`;
    this.http.get(url).subscribe({
      next: (data) => {
        this.pokemonData = data;
        this.error = false;
      },
      error: () => {
        this.pokemonData = null;
        this.error = true;
      }
    });
  }
}