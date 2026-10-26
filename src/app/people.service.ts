import { Service, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { PeopleResponse, Person } from './models/person.model';

@Service()
export class PeopleService {
  private readonly http = inject(HttpClient);
  // API en panne : remplace l'adresse par '/people-backup.json' (les mêmes 30 personnes, dans public/)
  private readonly url = 'https://randomuser.me/api/?seed=cda2&results=30&nat=fr';

  readonly people = signal<Person[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  constructor() {
    this.load(); // le service n'est fabriqué qu'une fois : la liste ne se charge qu'une fois
  }

  add(person: Person): void {
    this.people.update((people) => [person, ...people]); // en tête de liste, et seulement en mémoire
  }

  private async load(): Promise<void> {
    try {
      const response = await firstValueFrom(this.http.get<PeopleResponse>(this.url));
      this.people.set(response.results);
    } catch {
      this.error.set("L'annuaire est indisponible. Réessaie dans un instant.");
    } finally {
      this.loading.set(false);
    }
  }
}
