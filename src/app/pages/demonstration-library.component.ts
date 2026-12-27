import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { demonstrationLibrary } from './demonstration-library.data';

@Component({
  selector: 'app-demonstration-library',
  standalone: true,
  imports: [RouterLink],
  template: `
<section class="section library-section" aria-labelledby="biblioteca-title">
  <div class="section-head">
    <div><p class="eyebrow">ACERVO TÉCNICO / SOFTDOWN</p><h2 id="biblioteca-title">Biblioteca de capacidades</h2><p>Estudos organizados por aplicação. Abra cada projeto para ver seus renders, pranchas e animações.</p></div>
    <span class="chip">30 demonstrações · 5 categorias</span>
  </div>
  <nav class="library-nav" aria-label="Categorias da biblioteca">
    @for (category of categories; track category.id) {
      <a routerLink="/demonstracoes" [fragment]="'library-' + category.id">{{ category.title }}</a>
    }
  </nav>
  @for (category of categories; track category.id) {
    <section class="library-category" [attr.aria-labelledby]="'library-' + category.id">
      <header class="library-category-head"><h3 [id]="'library-' + category.id">{{ category.title }}</h3><p>{{ category.description }}</p></header>
      <div class="library-grid">
        @for (study of category.studies; track study.id) {
          <article class="panel library-study" [class.is-expanded]="expanded().has(study.id)">
            <div class="library-study-preview"><img [src]="study.items[0].poster || study.items[0].src" [alt]="study.title + ' — demonstração visual'" loading="lazy" decoding="async"></div>
            <div class="library-study-body">
              <h4>{{ study.title }}</h4><p>{{ study.description }}</p>
              <button class="btn secondary library-toggle" type="button" (click)="toggle(study.id)" [attr.aria-expanded]="expanded().has(study.id)" [attr.aria-controls]="expanded().has(study.id) ? 'study-' + study.id : null">{{ expanded().has(study.id) ? 'Recolher demonstrações' : 'Ver ' + study.items.length + (study.items.length === 1 ? ' demonstração' : ' demonstrações') }} <span aria-hidden="true">{{ expanded().has(study.id) ? '−' : '+' }}</span></button>
            </div>
            @if (expanded().has(study.id)) {
              <div class="library-study-details" [id]="'study-' + study.id">
                @for (media of study.items; track media.src) {
                  <figure class="library-figure">
                    <div class="library-media">
                      @if (media.kind === 'video') {
                        <video controls playsinline preload="none" [loop]="media.loop || false" [poster]="media.poster || ''" [attr.aria-label]="media.title"><source [src]="media.src" type="video/mp4">Seu navegador não suporta vídeo HTML5.</video>
                      } @else {
                        <img [src]="media.src" [alt]="media.title" [width]="media.width" [height]="media.height" loading="lazy" decoding="async">
                      }
                    </div>
                    <figcaption><strong>{{ media.title }}</strong><p>{{ media.description }}</p></figcaption>
                  </figure>
                }
              </div>
            }
          </article>
        }
      </div>
    </section>
  }
  <p class="fine">Prévia visual de estudos da Softdown, incluindo comparações internas de versões. Não são pacotes licenciados para download; as condições de utilização comercial são negociadas separadamente. Vídeos pré-renderizados não constituem medição de desempenho em tempo real.</p>
</section>
`,
  styles: [`
:host{display:block}.library-section{scroll-margin-top:24px}.library-nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 28px}.library-nav a{border:1px solid var(--line);background:var(--panel);padding:9px 12px;border-radius:8px;font-size:.85rem;font-weight:650;color:var(--accent-dark);text-decoration:none}.library-nav a:hover{border-color:var(--accent)}.library-category{margin:28px 0 36px}.library-category-head h3{font-size:1.45rem;margin:0 0 5px;scroll-margin-top:24px}.library-category-head p{color:var(--muted);margin:0 0 16px}.library-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,244px),1fr));gap:16px}.library-study{padding:0;overflow:hidden;display:grid;grid-template-rows:auto 1fr;min-width:0}.library-study.is-expanded{grid-column:1/-1;grid-template-columns:minmax(0,300px) minmax(0,1fr);grid-template-rows:auto auto}.library-study-preview{display:flex;align-items:center;justify-content:center;aspect-ratio:16/10;background:#1d222c;overflow:hidden}.library-study-preview img{display:block;width:100%;height:100%;object-fit:contain}.library-study-body{padding:16px;display:flex;flex-direction:column;align-items:flex-start;gap:8px}.library-study-body h4{font-size:1.13rem;margin:0}.library-study-body p{color:var(--muted);font-size:.88rem;line-height:1.45;margin:0 0 6px}.library-toggle{width:100%;justify-content:space-between;margin-top:auto;min-height:44px}.library-study-details{grid-column:1/-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;border-top:1px solid var(--line);padding:16px}.library-figure{margin:0;border:1px solid var(--line);border-radius:10px;overflow:hidden;min-width:0;background:var(--panel)}.library-media{background:#1d222c;display:flex;align-items:center;justify-content:center;min-height:100px}.library-media img,.library-media video{display:block;width:100%;height:auto;max-height:540px;object-fit:contain}.library-figure figcaption{padding:12px 14px}.library-figure p{margin:4px 0 0;color:var(--muted);font-size:.85rem}.library-figure strong{font-size:.93rem}@media(max-width:640px){.library-study.is-expanded{grid-template-columns:1fr}.library-study-details{grid-template-columns:1fr;padding:10px}.library-study-preview{aspect-ratio:16/10}.library-nav a{font-size:.78rem}}
`]
})
export class DemonstrationLibraryComponent {
  readonly categories = demonstrationLibrary;
  readonly expanded = signal<ReadonlySet<string>>(new Set());
  toggle(id: string): void {
    this.expanded.update(current => {
      const next = new Set(current);
      if (next.has(id)) { next.delete(id); } else { next.add(id); }
      return next;
    });
  }
}
