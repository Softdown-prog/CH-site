import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { presentationCatalog } from '../core/mock-backend';

const areas: Record<string, {path: string; label: string}> = {
  'asset-forge': {path:'/demonstracoes/criaturas',label:'Ver criaturas e assets'},
  'ch-blender': {path:'/demonstracoes/personagens',label:'Ver sprites e personagens'},
  'world-building': {path:'/demonstracoes/mundos',label:'Ver mundos 3D'},
  'realtime-3d': {path:'/demonstracoes/gameplay',label:'Ver exemplos de gameplay'},
  'dataset-forge': {path:'/operacao',label:'Ver fluxo de operação'},
  'a7-operator': {path:'/operacao',label:'Conhecer operação por agentes'},
  'softvideo': {path:'/demonstracoes/softvideo',label:'Ver produção audiovisual'},
  'sdl-game-engine': {path:'/demonstracoes/mundos/city-horizon',label:'Ver estudo visual City Horizon'},
  'infrastructure': {path:'/operacao',label:'Ver ambientes de execução'}
};
@Component({standalone:true,imports:[RouterLink],template:`
<section class="content-hero">
  <div><h1>O que é o A7?</h1><p>Uma plataforma de ferramentas da Softdown para produção de jogos 2D e 3D, preparada para ser executada e operada por agentes de inteligência artificial.</p>
  <div class="actions"><a routerLink="/operacao" class="btn primary">Como operar →</a><a routerLink="/demonstracoes" class="btn secondary">Explorar resultados</a></div></div>
  <figure><img src="/demonstracoes/mundos-3d/ilhas-celestes.jpg" alt="Cena de plataforma em ilhas flutuantes produzida com receitas do CH Blender" width="720" height="406"><figcaption>Ilhas Celestes · estudo visual CH Blender</figcaption></figure>
</section>
<section class="section"><div class="section-head"><div><h2>Ferramentas e aplicações</h2><p>Capacidades do ecossistema, organizadas de acordo com o trabalho de produção.</p></div></div><div class="tool-grid platform-tools">
  @for(tool of tools;track tool.id){
    <article class="panel tool-card"><span class="tool-category">{{tool.category.split(' / ').pop()}}</span><h3>{{tool.name}}</h3><p>{{tool.description}}</p>
      @if(areas[tool.id];as area){<a [routerLink]="area.path" class="text-link">{{area.label}} →</a>}
    </article>
  }
</div><p class="fine">O catálogo descreve capacidades do A7. Disponibilidade, requisitos e compatibilidade de cada componente são definidos na proposta de licenciamento. Estudos visuais não são comprovação de desempenho ou homologação das integrações em tempo real.</p></section>
<section class="section callout"><div><h2>Pronto para avaliar o A7?</h2><p>Conte-nos qual jogo você está desenvolvendo, seu ambiente e as ferramentas de interesse.</p></div><a routerLink="/contato" class="btn primary">Conversar com a Softdown →</a></section>
`})
export class PlatformComponent {
  readonly tools = presentationCatalog().tools;
  readonly areas = areas;
}
