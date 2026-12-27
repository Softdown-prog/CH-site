import type { Routes } from '@angular/router';
import { galleryRouteEntries } from './pages/demonstration-library.data';
import { authGuard } from './core/auth.guard';
import { environment } from '../environments/environment';
const clientRoutes:Routes=[
  {path:'entrar',title:'Entrar | Softdown',data:{register:false},loadComponent:()=>import('./pages/account.component').then(m=>m.AccountComponent)},
  {path:'cadastro',title:'Cadastro | Softdown',data:{register:true},loadComponent:()=>import('./pages/account.component').then(m=>m.AccountComponent)},
  {path:'cliente',title:'Minhas licenças | Softdown',canActivate:[authGuard],loadComponent:()=>import('./pages/customer.component').then(m=>m.CustomerComponent)},
  {path:'avaliacao',title:'Avaliação | Softdown',loadComponent:()=>import('./pages/trial.component').then(m=>m.TrialComponent)}
];
export const routes: Routes=[
  {path:'',title:'A7 — Ferramentas para jogos | Softdown',loadComponent:()=>import('./pages/catalog.component').then(m=>m.CatalogComponent)},
  {path:'demonstracoes',title:'Demonstrações | Softdown',loadComponent:()=>import('./pages/demonstrations.component').then(m=>m.DemonstrationsComponent)},
  ...galleryRouteEntries.map(entry => ({
    path: entry.path, title: entry.title + ' | Softdown',
    data: {categoryId: entry.categoryId, studyId: entry.studyId},
    loadComponent: () => import('./pages/demonstration-library.component').then(m => m.DemonstrationLibraryComponent)
  })),
  {path:'plataforma',title:'Plataforma A7 | Softdown',loadComponent:()=>import('./pages/platform.component').then(m=>m.PlatformComponent)},
  {path:'operacao',title:'Operação por agentes de IA | Softdown',loadComponent:()=>import('./pages/operation.component').then(m=>m.OperationComponent)},
  {path:'sobre',title:'Sobre a Softdown | Softdown',data:{page:'sobre'},loadComponent:()=>import('./pages/institutional.component').then(m=>m.InstitutionalComponent)},
  {path:'licenciamento',title:'Licenciamento | Softdown',data:{page:'licenciamento'},loadComponent:()=>import('./pages/institutional.component').then(m=>m.InstitutionalComponent)},
  {path:'faq',title:'Perguntas frequentes | Softdown',data:{page:'faq'},loadComponent:()=>import('./pages/institutional.component').then(m=>m.InstitutionalComponent)},
  {path:'contato',title:'Contato | Softdown',data:{page:'contato'},loadComponent:()=>import('./pages/institutional.component').then(m=>m.InstitutionalComponent)},
  {path:'privacidade',title:'Privacidade e uso do site | Softdown',data:{page:'privacidade'},loadComponent:()=>import('./pages/institutional.component').then(m=>m.InstitutionalComponent)},
  ...(!environment.presentationOnly?clientRoutes:[]),
  // Checkout e pagamento online não estão expostos, mesmo no modo demonstração.
  {path:'**',redirectTo:''}
];
