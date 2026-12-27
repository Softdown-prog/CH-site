import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({standalone:true,imports:[RouterLink],template:`
<section class="page-intro operation-intro"><h1>Operação por agentes de IA</h1><p>O A7 deve ser executado e operado por agentes de inteligência artificial. O agente interpreta os requisitos do jogo, aciona as ferramentas autorizadas, acompanha os processos e verifica os resultados.</p></section>
<section class="operation-workflow" aria-labelledby="flow-title">
  <h2 id="flow-title">Como funciona</h2>
  <ol class="operation-steps">
    <li><h3>Solicitação do desenvolvedor</h3><p>Definição dos recursos, estilo, regras do projeto e formatos desejados.</p></li>
    <li><h3>Planejamento pelo agente</h3><p>O agente organiza as tarefas e seleciona as ferramentas A7 adequadas.</p></li>
    <li><h3>Execução no ambiente</h3><p>O agente aciona os recursos instalados no Windows ou em uma VPS autorizada, conforme os requisitos de cada componente.</p></li>
    <li><h3>Validação e entrega</h3><p>Verificação dos resultados, revisão humana e integração dos artefatos ao jogo.</p></li>
  </ol>
</section>
<section class="section"><div class="section-head"><div><h2>Onde executar</h2><p>Escolha o ambiente conforme sua produção e a composição licenciada.</p></div></div><div class="environment-grid">
  <article class="panel environment-card"><span class="environment-label">Computador local</span><h3>Windows</h3><p>Para operar o A7 na estação de desenvolvimento com um agente de IA autorizado a utilizar os arquivos, comandos e ferramentas necessários.</p><ul><li>Desenvolvimento, testes e revisão visual local.</li><li>Instalação e dependências conforme os componentes contratados.</li><li>Recursos de CPU, memória e GPU de acordo com cada tarefa.</li></ul></article>
  <article class="panel environment-card"><span class="environment-label">Servidor remoto</span><h3>VPS</h3><p>Para hospedar os componentes compatíveis, executar tarefas mais longas e organizar processos de produção em um ambiente remoto.</p><ul><li>Acesso autorizado pelo agente de IA ao ambiente.</li><li>Processos de geração, validação e automação compatíveis com a VPS.</li><li>Requisitos de sistema, recursos e armazenamento definidos conforme o projeto.</li></ul></article>
</div></section>
<section class="section"><div class="section-head"><div><h2>O que é necessário</h2></div></div><div class="requirements-grid">
  <article class="panel"><h3>Agente de IA</h3><p>Um agente com capacidade de operar ferramentas e executar as tarefas no ambiente autorizado. O A7 não é um serviço de chat nem substitui o agente.</p></article>
  <article class="panel"><h3>Ambiente configurado</h3><p>Sistema, dependências, permissões, armazenamento e engines compatíveis com os componentes escolhidos.</p></article>
  <article class="panel"><h3>Licença e supervisão</h3><p>Uso de acordo com a modalidade contratada e permissões limitadas ao trabalho autorizado pelo desenvolvedor.</p></article>
</div><p class="fine">A compatibilidade por componente, os requisitos mínimos e a forma de disponibilização são confirmados na proposta. Serviços de IA, infraestrutura e engines de terceiros podem ter requisitos e custos próprios; não estão automaticamente incluídos na licença do A7.</p></section>
<section class="section callout"><div><h2>Vamos entender seu ambiente</h2><p>Informe se pretende utilizar Windows, VPS ou ambos, qual agente está usando e o objetivo do seu jogo.</p></div><a routerLink="/contato" class="btn primary">Solicitar orientação comercial →</a></section>
`})
export class OperationComponent {}
