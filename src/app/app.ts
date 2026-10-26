import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PeopleService } from './people.service';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  peopleService = inject(PeopleService);
}
