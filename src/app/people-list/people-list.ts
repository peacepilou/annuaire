import { Component, computed, inject, signal } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { FavoritesService } from '../favorites.service';
import { PeopleService } from '../people.service';
import { PersonCard } from '../person-card/person-card';

@Component({
  imports: [FormField, PersonCard],
  selector: 'app-people-list',
  styleUrl: './people-list.css',
  templateUrl: './people-list.html',
})
export class PeopleList {
  peopleService = inject(PeopleService);
  favorites = inject(FavoritesService);

  filters = signal({ search: '' });
  filtersForm = form(this.filters);

  visiblePeople = computed(() => {
    const search = this.filters().search.trim().toLowerCase();
    return this.peopleService
      .people()
      .filter((p) => `${p.name.first} ${p.name.last}`.toLowerCase().includes(search));
  });

  readonly pageSize = 10;
  page = signal(1);
  pageCount = computed(() => Math.max(1, Math.ceil(this.visiblePeople().length / this.pageSize)));
  pagePeople = computed(() =>
    this.visiblePeople().slice((this.page() - 1) * this.pageSize, this.page() * this.pageSize),
  );
}
