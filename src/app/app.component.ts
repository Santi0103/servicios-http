import { Component, OnDestroy, OnInit } from '@angular/core';
import { Character } from './interfaces/characters.interface';
import { Subscription } from 'rxjs';
import { CharactersServicesService } from './services/characters.services.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent implements OnInit, OnDestroy {
  character: Character[] = [];
  private subscription: Subscription;

  constructor(private charactersServices: CharactersServicesService) {}

  ngOnInit(): void {
    this.subscription = this.charactersServices
      .getCharacter()
      .subscribe({
        next: (data) => {
          this.character = data;
          console.log('Si cargó');
        },
        error: (error) => {
          console.log(error);
        },
        complete: () => {
          console.log('Proceso completado');
        },
      });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}

