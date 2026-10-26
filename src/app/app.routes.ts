import { Routes } from '@angular/router';
import { AddPerson } from './add-person/add-person';
import { Favorites } from './favorites/favorites';
import { favoritesGuard } from './favorites-guard';
import { PeopleList } from './people-list/people-list';
import { PersonDetail } from './person-detail/person-detail';

export const routes: Routes = [
  { path: '', component: PeopleList },
  { path: 'personnes/:id', component: PersonDetail },
  { path: 'favoris', component: Favorites, canActivate: [favoritesGuard] },
  { path: 'ajouter', component: AddPerson },
];
