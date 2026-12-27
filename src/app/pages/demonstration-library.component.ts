import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { galleryCategories, categoryMediaCount, studyCover } from './demonstration-library.data';

@Component({standalone:true,imports:[RouterLink,RouterLinkActive],template:`
<nav class="breadcrumbs" aria-label="Caminho da página">
  <a routerLink="/">Início</a><span aria-hidden="true">/</span><a routerLink="/demonstracoes">Demonstrações</a><span aria-hidden="true">/</span>
  @if(study){<a [routerLink]="['/demonstracoes',category.id]">{{category.title}}</a><span aria-hidden="true">/</span><span aria-current="page">{{study.title}}</span>}
  @else{<span aria-current="page">{{category.title}}</span>}
</nav>
<div class="gallery-layout">
  <aside class="gallery-sidebar">
    <nav aria-label="Categorias de demonstrações">
      <h2>Categorias</h2>
      @for(item of categories;track item.id){<a [routerLink]="['/demonstracoes',item.id]" routerLinkActive="selected" [routerLinkActiveOptions]="{exact:false}">{{item.title}}</a>}
    </nav>
    <a class="sidebar-back" routerLink="/demonstracoes">← Todas as categorias</a>
  </aside>
  <div class="gallery-main">
    @if(study; as selected){
      <header class="detail-intro"><h1>{{selected.title}}</h1><p>{{selected.description}}</p><span>{{selected.items.length}} {{selected.items.length === 1 ? 'mídia' : 'mídias'}} neste estudo</span></header>
      <section class="media-collection" aria-label="Imagens e vídeos do estudo">
        @for(media of selected.items;track media.src){
          <figure class="asset-media">
            <div class="asset-frame" [class.portrait]="media.height > media.width">
              @if(media.kind === 'video'){
                <video controls playsinline preload="none" [loop]="media.loop || false" [attr.poster]="media.poster || null" [attr.aria-label]="media.title" [width]="media.width" [height]="media.height"><source [src]="media.src" type="video/mp4">Seu navegador não suporta vídeo HTML5.</video>
              }@else{
                <img [src]="media.src" [alt]="media.title" [width]="media.width" [height]="media.height" loading="lazy" decoding="async">
              }
            </div>
            <figcaption><h2>{{media.title}}</h2><p>{{media.description}}</p><span class="media-spec">{{media.kind === 'video' ? 'Vídeo' : 'Imagem'}} · {{media.width}} × {{media.height}} @if(media.seconds){ · {{media.seconds}} s}</span></figcaption>
          </figure>
        }
      </section>
      <div class="detail-end"><a [routerLink]="['/demonstracoes',category.id]" class="btn secondary">← Voltar à categoria</a><a routerLink="/contato" class="btn primary">Consultar licenciamento</a></div>
    }@else{
      <header class="detail-intro"><h1>{{category.title}}</h1><p>{{category.description}}</p><span>{{category.studies.length}} {{category.studies.length === 1 ? 'estudo' : 'estudos'}} · {{count(category)}} {{count(category) === 1 ? 'mídia' : 'mídias'}}</span></header>
      <section class="study-grid" aria-label="Estudos da categoria">
        @for(item of category.studies;track item.id){
          <article class="gallery-card study-card">
            <a [routerLink]="['/demonstracoes',category.id,item.id]">
              <div class="gallery-cover" [class.cover-scene]="category.id === 'mundos' || category.id === 'gameplay'"><img [src]="cover(item)" alt="" loading="lazy" decoding="async"></div>
              <div class="gallery-card-copy"><p class="gallery-count">{{item.items.length}} {{item.items.length === 1 ? 'mídia' : 'mídias'}}</p><h2>{{item.title}}</h2><p>{{item.description}}</p><span class="gallery-card-link">Ver estudo <span aria-hidden="true">→</span></span></div>
            </a>
          </article>
        }
      </section>
    }
    <p class="fine gallery-disclaimer">Materiais de apresentação da Softdown; não são downloads licenciados. Vídeos pré-renderizados não medem desempenho em tempo real. Compatibilidade e versões são confirmadas em demonstração técnica.</p>
  </div>
</div>
`})
export class DemonstrationLibraryComponent {
  private readonly route = inject(ActivatedRoute);
  readonly categories = galleryCategories;
  readonly category = this.categories.find(item => item.id === this.route.snapshot.data['categoryId'])!;
  readonly study = this.category.studies.find(item => item.id === this.route.snapshot.data['studyId']);
  readonly count = categoryMediaCount;
  readonly cover = studyCover;
}
