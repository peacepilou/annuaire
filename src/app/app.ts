import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { FavoritesService } from './favorites.service';
import { PeopleService } from './people.service';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  peopleService = inject(PeopleService);
  favorites = inject(FavoritesService);
}
