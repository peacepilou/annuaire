import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Person } from '../models/person.model';

@Component({
  imports: [RouterLink],
  selector: 'app-person-card',
  styleUrl: './person-card.css',
  templateUrl: './person-card.html',
})
export class PersonCard {
  person = input.required<Person>();
}
