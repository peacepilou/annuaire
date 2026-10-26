import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PeopleService } from '../people.service';

@Component({
  imports: [RouterLink],
  selector: 'app-person-detail',
  styleUrl: './person-detail.css',
  templateUrl: './person-detail.html',
})
export class PersonDetail {
  peopleService = inject(PeopleService);
  id = input.required<string>(); // le :id de l'adresse, c'est le login.uuid de la personne

  person = computed(() => this.peopleService.people().find((p) => p.login.uuid === this.id()));
}
