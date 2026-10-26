import { Service, computed, signal } from '@angular/core';

@Service()
export class FavoritesService {
  // les login.uuid des favoris, relus au démarrage
  readonly ids = signal<string[]>(JSON.parse(localStorage.getItem('favorites') ?? '[]'));
  readonly count = computed(() => this.ids().length);

  isFavorite(id: string): boolean {
    return this.ids().includes(id);
  }

  toggle(id: string): void {
    this.ids.update((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));
    localStorage.setItem('favorites', JSON.stringify(this.ids())); // localStorage ne range que du texte
  }
}
