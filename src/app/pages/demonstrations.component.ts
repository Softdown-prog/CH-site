import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { galleryCategories, categoryMediaCount } from './demonstration-library.data';

@Component({standalone:true,imports:[RouterLink],template:`
<section class="gallery-intro">
  <div><h1>Biblioteca de <em>demonstrações.</em></h1>
    <p>Explore exemplos reais de criação de assets, personagens e ambientes para jogos 2D e 3D. Escolha uma categoria para acessar os estudos, imagens e animações.</p>
    <div class="actions"><a routerLink="/plataforma" class="btn secondary">Conhecer as ferramentas</a><a routerLink="/operacao" class="btn text-link">Como o A7 é operado →</a></div>
  </div>
  <div class="gallery-summary"><strong>{{categories.length}} categorias</strong><span>{{studyCount}} estudos · {{mediaCount}} mídias</span></div>
</section>
<section class="gallery-categories" aria-labelledby="biblioteca-title">
  <h2 id="biblioteca-title" class="sr-only">Categorias de demonstração</h2>
  @for(category of categories;track category.id){
    <article class="gallery-card" [id]="'library-' + category.id">
      <a [routerLink]="['/demonstracoes',category.id]" [attr.id]="category.id === 'mundos' ? 'worlds-title' : category.id === 'criaturas' ? 'crab-title' : null">
        <div class="gallery-cover" [class.cover-scene]="category.id === 'mundos' || category.id === 'gameplay'"><img [src]="category.cover" alt="" loading="lazy" decoding="async"></div>
        <div class="gallery-card-copy">
          <p class="gallery-count">{{category.studies.length}} {{category.studies.length === 1 ? 'estudo' : 'estudos'}} · {{count(category)}} {{count(category) === 1 ? 'mídia' : 'mídias'}}</p>
          <h3>{{category.title}}</h3><p>{{category.description}}</p>
          <span class="gallery-card-link">Explorar categoria <span aria-hidden="true">→</span></span>
        </div>
      </a>
    </article>
  }
</section>
<p class="fine gallery-disclaimer">As demonstrações são prévias de trabalhos da Softdown. Imagens e vídeos não constituem pacotes licenciados nem benchmarks em tempo real.</p>
<section class="section callout compact-callout"><div><h2>Aplique a tecnologia ao seu jogo</h2><p>Conheça o fluxo de desenvolvimento com agentes de IA e as condições de licenciamento.</p></div><a routerLink="/licenciamento" class="btn primary">Licenciamento →</a></section>
`})
export class DemonstrationsComponent {
  readonly categories = galleryCategories;
  readonly count = categoryMediaCount;
  readonly studyCount = this.categories.reduce((sum,category) => sum + category.studies.length, 0);
  readonly mediaCount = this.categories.reduce((sum,category) => sum + this.count(category), 0);
}
