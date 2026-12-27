import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { environment } from '../../environments/environment';
import { PortalApi } from '../core/portal-api.service';
import type { Catalog } from '../core/models';
import { formatError } from '../core/security';

@Component({standalone:true,imports:[RouterLink],template:`
<section class="hero">
  <div class="hero-copy"><p class="eyebrow">A7 · SOFTDOWN</p>
  <h1>Desenvolva jogos com <em>agentes de IA.</em></h1>
  <p>O A7 é uma suíte de ferramentas para criar assets, personagens, ambientes e jogos 2D/3D. Agentes de inteligência artificial executam e operam as ferramentas em um ambiente de desenvolvimento autorizado.</p>
  <div class="actions"><a routerLink="/demonstracoes" class="btn primary">Explorar demonstrações <span aria-hidden="true">→</span></a><a routerLink="/plataforma" class="btn secondary">Conhecer o A7</a></div>
  <p class="meta">Windows ou VPS · <a routerLink="/operacao">Veja como funciona a operação</a></p></div>
  <div class="showcase" aria-label="Demonstrações visuais A7">
    <a class="showcase-feature" routerLink="/demonstracoes/mundos/city-horizon">
      <img src="/demonstracoes/mundos-3d/city-horizon.jpg" alt="Parque litorâneo criado com casas, atrações e vegetação procedural" width="720" height="406" fetchpriority="high">
      <div class="showcase-caption"><span>City Horizon · CH Blender</span><strong>Mundos procedurais <span aria-hidden="true">↗</span></strong></div>
    </a>
    <div class="showcase-grid">
      <a routerLink="/demonstracoes/criaturas/caranguejo-estilizado" class="showcase-thumb">
        <img src="/demonstracoes/caranguejo/cena-3d-caranguejo.png" alt="" width="640" height="360" loading="lazy">
        <span>Criaturas e sprites <span aria-hidden="true">↗</span></span>
      </a>
      <a routerLink="/demonstracoes/mundos/ilhas-celestes" class="showcase-thumb">
        <img src="/demonstracoes/mundos-3d/ilhas-celestes.jpg" alt="" width="720" height="406" loading="lazy">
        <span>Ilhas Celestes <span aria-hidden="true">↗</span></span>
      </a>
    </div>
  
  </div>
</section>
@if(loading()){<section class="panel" aria-busy="true"><p>Carregando catálogo…</p></section>}
@else if(error()){<section class="panel"><p role="alert" class="notice error">{{error()}}</p><button class="btn secondary" (click)="load()">Tentar novamente</button></section>}
@else if(catalog();as data){
<section class="section home-flow">
  <div class="section-head"><div><h2>Da ideia ao resultado</h2><p>Um fluxo integrado, coordenado por agentes de IA.</p></div><a routerLink="/operacao" class="text-link">Entender a operação →</a></div>
  <div class="flow-steps">
    <article><h3>Defina o jogo</h3><p>Descreva ao agente o objetivo, estilo e os recursos necessários.</p></article>
    <article><h3>Execute a produção</h3><p>O agente utiliza as ferramentas A7 para gerar, renderizar e validar recursos.</p></article>
    <article><h3>Integre e revise</h3><p>Revise os resultados e use os artefatos adequados ao projeto, conforme a licença.</p></article>
  </div>
</section>
<section class="section home-capabilities">
  <div class="section-head"><div><h2>Um ecossistema para jogos</h2><p>Conheça as áreas de atuação do A7.</p></div><a routerLink="/plataforma" class="text-link">Todas as ferramentas →</a></div>
  <div class="home-capability-grid">
    <a routerLink="/demonstracoes/personagens" class="capability-tile"><img src="/demonstracoes/biblioteca/golem-quatro-vistas.webp" alt="" loading="lazy"><div><h3>Assets e personagens</h3><p>Sprites, criaturas, animações e renders.</p><span>Ver exemplos →</span></div></a>
    <a routerLink="/demonstracoes/mundos" class="capability-tile"><img src="/demonstracoes/mundos-3d/mundo-refinado.jpg" alt="" loading="lazy"><div><h3>Mundos e ambientes</h3><p>Construção procedural para jogos 2D/3D.</p><span>Ver exemplos →</span></div></a>
    <a routerLink="/demonstracoes/gameplay" class="capability-tile"><img src="/demonstracoes/biblioteca/terrania-cavaleiro-gigante-poster.webp" alt="" loading="lazy"><div><h3>Integração em jogo</h3><p>Exemplos de projetos próprios em execução.</p><span>Ver exemplos →</span></div></a>
  </div>
</section>
<section class="section callout"><div><h2>Operação orientada por agentes</h2><p>O A7 não substitui o agente de IA. Ele fornece as ferramentas que o agente opera no Windows ou em uma VPS, de acordo com os componentes e requisitos da versão licenciada.</p></div><a class="btn primary" routerLink="/operacao">Ambientes e requisitos →</a></section>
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
</div><div class="trial-strip"><div><h3>Fale sobre seu projeto.</h3><p>A Softdown atende consultas sobre licenciamento, avaliação e condições comerciais. Não há compra online nesta fase.</p></div><a routerLink="/contato" class="btn secondary contact-mail">Contato comercial →</a></div>
</section>}
`})
export class CatalogComponent {
  private api=inject(PortalApi);
  readonly email=environment.contactEmail;
  contact(plan?:string):string{
    const subject=plan?'Licenciamento A7 - '+plan:'Informações de licenciamento A7';
    const body=['Olá, Softdown!','Gostaria de saber mais sobre o licenciamento da plataforma A7.','','Projeto: ','Finalidade de uso: ','Capacidades de interesse: ','Ambiente (Windows ou VPS): ','Agente de IA / ferramentas de execução: ','Engine ou formato de saída: '].join('\n');
    return 'mailto:'+this.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  }
  readonly catalog=signal<Catalog|null>(null);readonly loading=signal(true);readonly error=signal('');
  constructor(){void this.load();}
  async load():Promise<void>{this.loading.set(true);this.error.set('');try{this.catalog.set(await this.api.catalog());}catch(e){this.error.set(formatError(e));}finally{this.loading.set(false);}}
}
