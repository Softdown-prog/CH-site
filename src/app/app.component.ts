import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { environment } from '../environments/environment';
import { AuthService } from './core/auth.service';
import { formatError } from './core/security';
import { CookieNoticeComponent } from './cookie-notice.component';

@Component({
  selector:'sd-root',standalone:true,imports:[RouterLink,RouterLinkActive,RouterOutlet,CookieNoticeComponent],
  template:`
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header class="topbar" (keydown.escape)="closeMenu(menuToggle)"><div class="shell nav">
      <a routerLink="/" class="brand" aria-label="Softdown, início" (click)="menuOpen.set(false)"><span class="brandmark">A7</span><span>softdown<span class="brand-sub">PLATAFORMA A7</span></span></a>
      <button #menuToggle type="button" class="nav-toggle" aria-controls="primary-navigation" [attr.aria-expanded]="menuOpen()" (click)="menuOpen.set(!menuOpen())"><span class="menu-icon" aria-hidden="true">{{menuOpen() ? "×" : "☰"}}</span>{{menuOpen() ? "Fechar" : "Menu"}}</button>
      <nav id="primary-navigation" [class.is-open]="menuOpen()" aria-label="Principal" (click)="menuOpen.set(false)"><a routerLink="/" routerLinkActive="active" ariaCurrentWhenActive="page" [routerLinkActiveOptions]="{exact:true}">Início</a><a routerLink="/plataforma" routerLinkActive="active" ariaCurrentWhenActive="page">Plataforma</a><a routerLink="/demonstracoes" routerLinkActive="active" ariaCurrentWhenActive="page">Demonstrações</a>@if(!presentationOnly){<a routerLink="/avaliacao" routerLinkActive="active" ariaCurrentWhenActive="page">Avaliação</a><a routerLink="/cliente" routerLinkActive="active" ariaCurrentWhenActive="page">Área do cliente</a>}<a routerLink="/operacao" routerLinkActive="active" ariaCurrentWhenActive="page">Operação</a><a routerLink="/licenciamento" routerLinkActive="active" ariaCurrentWhenActive="page">Licenciamento</a><a routerLink="/faq" routerLinkActive="active" ariaCurrentWhenActive="page">FAQ</a><a routerLink="/contato" routerLinkActive="active" ariaCurrentWhenActive="page" class="contact-nav">Contato</a></nav>
      @if(!presentationOnly){<div class="nav-account">
        @if(auth.customer();as customer){<span class="user-name">{{customer.name}}</span><button class="btn small secondary" (click)="logout()" [disabled]="busy()">Sair</button>}
        @else {<a class="btn small secondary" routerLink="/entrar">Entrar</a>}
      </div>}
    </div></header>
    @if(presentationOnly){<div class="demo-banner">Licenciamento sob consulta · Portal de apresentação</div>}@else if(demo){<div class="demo-banner">AMBIENTE DEMONSTRATIVO · Sem pagamento online.</div>}
    @if(error()){<div class="shell"><p class="notice error" role="alert">{{error()}}</p></div>}
    <main id="conteudo" class="shell main" tabindex="-1"><router-outlet /></main>
    <footer class="footer"><div class="shell footer-inner"><div><strong>Softdown</strong><p>A7 · Plataforma integrada para desenvolvimento de jogos.</p></div><div class="footer-links"><a routerLink="/">Início</a><a routerLink="/plataforma">Plataforma</a><a routerLink="/operacao">Operação</a><a routerLink="/demonstracoes">Demonstrações</a>@if(!presentationOnly){<a routerLink="/avaliacao">Avaliação de 30 dias</a><a routerLink="/cliente">Minhas licenças</a>}<a routerLink="/sobre">Sobre</a><a routerLink="/licenciamento">Licenciamento</a><a routerLink="/faq">FAQ</a><a routerLink="/privacidade">Privacidade</a><a routerLink="/contato">Contato</a><a [href]="contactHref">{{email}}</a></div><span>© {{year}} Softdown</span></div></footer>
    <sd-cookie-notice />
  `
})
export class AppComponent {
  readonly auth=inject(AuthService);
  private router=inject(Router);
  readonly demo=environment.mock;
  readonly presentationOnly=environment.presentationOnly;
  readonly email=environment.contactEmail;
  readonly contactHref="mailto:"+this.email+"?subject="+encodeURIComponent("Informações de licenciamento A7");
  readonly year=new Date().getFullYear();
  readonly menuOpen=signal(false);
  closeMenu(toggle:HTMLButtonElement):void{if(this.menuOpen()){this.menuOpen.set(false);toggle.focus();}}
  readonly busy=signal(false);
  readonly error=signal('');
  constructor(){if(!this.presentationOnly)void this.auth.ensure().catch(()=>{});}
  async logout():Promise<void>{
    this.busy.set(true);this.error.set('');
    try{await this.auth.logout();await this.router.navigate(['/']);}
    catch(e){this.error.set(formatError(e));}finally{this.busy.set(false);}
  }
}
