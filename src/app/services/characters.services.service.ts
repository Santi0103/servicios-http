import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Character } from '../interfaces/characters.interface';

@Injectable({
  providedIn: 'root'
})
export class CharactersServicesService {
  url: string;

  constructor(private http: HttpClient) {
    this.url = 'https://api.tvmaze.com/shows';
  }

  getCharacter() {
    return this.http.get<Character[]>(this.url);
  }
}
