import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

/** Página "Sobre o projeto": missão, visão, valores e por que o portal existe. */
@Component({
  imports: [RouterLink, MatButtonModule, MatIconModule],
  selector: 'app-sobre',
  styleUrl: './sobre.css',
  templateUrl: './sobre.html',
})
export class SobrePage {
  protected readonly valores = [
    {
      icone: 'visibility',
      nome: 'Visibilidade',
      texto: 'Mostrar o nome, a trajetória e as descobertas de mulheres que fizeram e fazem ciência.',
    },
    {
      icone: 'fact_check',
      nome: 'Informação confiável',
      texto: 'Publicar dados conferidos e, sempre que possível, com o link da fonte.',
    },
    {
      icone: 'accessibility_new',
      nome: 'Acessibilidade',
      texto: 'Um site que qualquer pessoa consegue usar: no celular, no computador e pelo teclado.',
    },
    {
      icone: 'forum',
      nome: 'Participação',
      texto: 'Qualquer visitante pode sugerir uma cientista; a equipe avalia cada sugestão.',
    },
    {
      icone: 'lock',
      nome: 'Respeito aos dados pessoais',
      texto: 'Pedimos só o necessário, com consentimento, e usamos o e-mail apenas para responder (LGPD).',
    },
    {
      icone: 'diversity_3',
      nome: 'Diversidade',
      texto: 'Cientistas brasileiras e de outros países, de várias áreas e épocas.',
    },
  ];

  protected readonly oferece = [
    { icone: 'search', texto: 'Catálogo com busca por nome ou instituição e filtro por área.' },
    { icone: 'timeline', texto: 'Perfil de cada cientista com biografia, contribuições, prêmios e linha do tempo.' },
    { icone: 'lightbulb', texto: 'Sugestão de novas cientistas por qualquer visitante.' },
    { icone: 'badge', texto: 'Área da equipe para cadastrar cientistas e avaliar as sugestões.' },
  ];

  protected readonly equipe = [
    'Arthur Vieira',
    'Cleber Borges',
    'Davi Vinicius',
    'Enzo Theodoro',
    'Guilherme Rodrigues',
    'Jonathan Santos',
  ];
}
