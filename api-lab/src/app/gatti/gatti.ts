import { Component, computed, inject, signal } from '@angular/core';
import { CatService, CatFact } from '../services/cat-service';
@Component({
imports: [],
selector: 'app-gatti',
styleUrl: './gatti.css',
templateUrl: './gatti.html',
})
export class Gatti {
  private readonly catService = inject(CatService);

  readonly fatto = signal<CatFact | null>(null);
  readonly loading = signal(false);
  readonly errore = signal<string | null>(null);

  // Livello 2: cronologia degli ultimi 5 fatti
  readonly cronologia = signal<CatFact[]>([]);

  // Livello 2: lunghezza media dei fatti
  readonly lunghezzaMedia = computed(() => {
    const lista = this.cronologia();
    if (lista.length === 0) {
      return 0;
    }
    const somma = lista.reduce((tot, f) => tot + f.length, 0);
    return Math.round((somma / lista.length) * 10) / 10; // una cifra decimale
  });

  constructor() {
    this.nuovoFatto();
  }

  nuovoFatto(): void {
    this.loading.set(true);
    this.errore.set(null);
    this.catService.getFact().subscribe({
      next: (dati) => {
        this.fatto.set(dati);
        this.cronologia.update((l) => [dati, ...l].slice(0, 5));
        this.loading.set(false);
      },
      error: (err) => {
        this.errore.set('Impossibile caricare il fatto: ' + err.message);
        this.loading.set(false);
      },
    });
  }
}