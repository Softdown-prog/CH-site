import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { environment } from '../../environments/environment';
import { PortalApi } from '../core/portal-api.service';
import type { Catalog } from '../core/models';
import { formatError } from '../core/security';

@Component({standalone:true,imports:[RouterLink],template:`
<section class="hero">
  <div class="hero-copy"><p class="eyebrow">SOFTDOWN · PLATAFORMA A7</p>
  <h1>Da criação procedural <em>ao jogo.</em></h1>
  <p>Crie assets, personagens e mundos 2D/3D em um ecossistema de ferramentas para desenvolvimento de jogos, automação e produção audiovisual.</p>
  <div class="actions"><a routerLink="/contato" class="btn primary">Consultar licenciamento <span aria-hidden="true">→</span></a><a routerLink="/demonstracoes" class="btn secondary">Ver demonstrações</a></div>
  <p class="meta">Licenciamento sob consulta · <a routerLink="/licenciamento">Como funciona</a></p></div>
  <div class="showcase" aria-label="Demonstrações visuais A7">
    <a class="showcase-feature" routerLink="/demonstracoes" fragment="worlds-title">
      <img src="/demonstracoes/mundos-3d/city-horizon.jpg" alt="Parque litorâneo criado com casas, atrações e vegetação procedural" width="720" height="406" fetchpriority="high">
      <div class="showcase-caption"><span>City Horizon · CH Blender</span><strong>Mundos procedurais <span aria-hidden="true">↗</span></strong></div>
    </a>
    <div class="showcase-grid">
      <a routerLink="/demonstracoes" fragment="crab-title" class="showcase-thumb">
        <img src="/demonstracoes/caranguejo/cena-3d-caranguejo.png" alt="" width="640" height="360" loading="lazy">
        <span>Personagens e sprites <span aria-hidden="true">↗</span></span>
      </a>
      <a routerLink="/demonstracoes" fragment="worlds-title" class="showcase-thumb">
        <img src="/demonstracoes/mundos-3d/ilhas-celestes.jpg" alt="" width="720" height="406" loading="lazy">
        <span>Ilhas Celestes <span aria-hidden="true">↗</span></span>
      </a>
    </div>
    <p class="showcase-note">Imagens de demonstrações produzidas com ferramentas da Softdown.</p>
  </div>
</section>
@if(loading()){<section class="panel" aria-busy="true"><p>Carregando catálogo…</p></section>}
@else if(error()){<section class="panel"><p role="alert" class="notice error">{{error()}}</p><button class="btn secondary" (click)="load()">Tentar novamente</button></section>}
@else if(catalog();as data){
<section class="section"><div class="section-head"><div><p class="eyebrow">A PLATAFORMA</p><h2>Um ecossistema, várias capacidades.</h2><p>{{data.description}}</p></div></div><div class="tool-grid">
@for(tool of data.tools;track tool.id){<article class="panel tool-card"><p class="eyebrow">{{tool.category}}</p><h3>{{tool.name}}</h3><p>{{tool.description}}</p></article>}
</div><p class="fine">As integrações CH Unity e CH Unreal estão em evolução. Disponibilidade, compatibilidade e entregáveis de cada versão são confirmados em negociação.</p></section>
<section id="planos" class="section plans-section"><div class="section-head"><div><p class="eyebrow">LICENÇAS</p><h2>Modalidades de licenciamento</h2><p>Compare as modalidades disponíveis. Valores, prazo, instalações e condições são combinados diretamente com a Softdown.</p></div></div>
<div class="plan-grid">
@for(plan of data.plans;track plan.id){
<article class="panel plan-card" [class.featured]="plan.id==='commercial'">
  @if(plan.id==='commercial'){<span class="featured-label">PARA PROJETOS COMERCIAIS</span>}
  <h3>{{plan.name}}</h3><p class="plan-description">{{plan.description}}</p>
  <div class="price consult">Sob consulta <small>Condições mediante negociação</small></div>
  <p class="fine">Escopo, permissões e validade definidos na proposta de licenciamento.</p>
  <a class="btn block" [class.primary]="plan.id==='commercial'" [class.secondary]="plan.id!=='commercial'" [href]="contact(plan.name)">Solicitar informações <span>→</span></a>
</article>}
</div><div class="trial-strip"><div><h3>Fale sobre seu projeto.</h3><p>A Softdown atende consultas sobre licenciamento, avaliação e condições comerciais. Não há compra online nesta fase.</p></div><a [href]="contact()" class="btn secondary contact-mail">{{email}} →</a></div>
</section>}
`})
export class CatalogComponent {
  private api=inject(PortalApi);
  readonly email=environment.contactEmail;
  contact(plan?:string):string{
    const subject=plan?'Licenciamento A7 - '+plan:'Informações de licenciamento A7';
    const body=['Olá, Softdown!','Gostaria de saber mais sobre o licenciamento da plataforma A7.','','Projeto: ','Finalidade de uso: ','Capacidades de interesse: ','Ambiente ou engine: '].join('\n');
    return 'mailto:'+this.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  }
  readonly catalog=signal<Catalog|null>(null);readonly loading=signal(true);readonly error=signal('');
  constructor(){void this.load();}
  async load():Promise<void>{this.loading.set(true);this.error.set('');try{this.catalog.set(await this.api.catalog());}catch(e){this.error.set(formatError(e));}finally{this.loading.set(false);}}
}
