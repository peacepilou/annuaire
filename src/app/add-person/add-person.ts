import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormField, FormRoot, email, form, max, min, minLength, required } from '@angular/forms/signals';
import { PeopleService } from '../people.service';
import { Person } from '../models/person.model';

@Component({
  imports: [FormField, FormRoot],
  selector: 'app-add-person',
  styleUrl: './add-person.css',
  templateUrl: './add-person.html',
})
export class AddPerson {
  private readonly peopleService = inject(PeopleService);
  private readonly router = inject(Router);

  contact = signal({ first: '', last: '', gender: 'female', age: 0, email: '', phone: '', city: '' });

  contactForm = form(
    this.contact,
    (path) => {
      required(path.first, { message: 'Le prénom est obligatoire.' });
      minLength(path.first, 2, { message: '2 caractères au moins.' });
      required(path.last, { message: 'Le nom est obligatoire.' });
      min(path.age, 1, { message: "L'âge doit dépasser 0." });
      max(path.age, 120, { message: '120 ans au plus.' });
      required(path.email, { message: "L'email est obligatoire." });
      email(path.email, { message: "Ce n'est pas un email valide." });
      required(path.city, { message: 'La ville est obligatoire.' });
    },
    { submission: { action: async () => this.save() } }, // lancée à l'envoi, si tout est valide
  );

  save(): void {
    const value = this.contact();
    const person: Person = {
      login: { uuid: crypto.randomUUID() }, // randomuser.me ne connaît pas ce contact : l'id se fabrique ici
      gender: value.gender === 'male' ? 'male' : 'female',
      name: { first: value.first, last: value.last },
      email: value.email,
      phone: value.phone,
      cell: value.phone,
      dob: { age: value.age },
      location: { city: value.city, country: 'France' },
      picture: {
        large: 'https://randomuser.me/api/portraits/lego/1.jpg',
        medium: 'https://randomuser.me/api/portraits/lego/1.jpg',
      },
    };
    this.peopleService.add(person);
    this.router.navigateByUrl(`/personnes/${person.login.uuid}`);
  }
}
