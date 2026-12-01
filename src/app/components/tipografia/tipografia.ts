import { afterNextRender, Component, ElementRef, signal, viewChildren } from '@angular/core';
import { RouterLink } from '@angular/router';

interface EstiloTexto {
  token: string;
  exemplo: string;
  uso: string;
  titulo?: boolean;
}

/** Página do design system com as fontes, a escala de texto e as regras de uso. */
@Component({
  imports: [RouterLink],
  selector: 'app-tipografia',
  styleUrl: './tipografia.css',
  templateUrl: './tipografia.html',
})
export class TipografiaPage {
  protected readonly alfabeto = 'Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz';
  protected readonly acentos = 'á à â ã é ê í ó ô õ ú ç · 0 1 2 3 4 5 6 7 8 9';

  /** Estilos de texto do Material 3 usados no site, do maior para o menor. */
  protected readonly escala: EstiloTexto[] = [
    { token: 'display-small', exemplo: 'Conheça as mulheres que transformaram a ciência', uso: 'Título principal de cada página', titulo: true },
    { token: 'headline-small', exemplo: 'Contribuições e prêmios', uso: 'Títulos de seção', titulo: true },
    { token: 'title-large', exemplo: 'Marie Curie', uso: 'Nomes em destaque e títulos de cartões', titulo: true },
    { token: 'title-medium', exemplo: 'Sobre a cientista', uso: 'Subtítulos e legendas de formulários' },
    { token: 'title-small', exemplo: 'Contribuição 1', uso: 'Títulos pequenos dentro de cartões' },
    { token: 'body-large', exemplo: 'Física e química nascida em Varsóvia e radicada na França.', uso: 'Texto principal e biografias' },
    { token: 'body-medium', exemplo: 'Pioneira no estudo da radioatividade.', uso: 'Texto de cartões e listas' },
    { token: 'body-small', exemplo: '1867–1934 · Polonesa e francesa', uso: 'Informações de apoio (menor tamanho permitido)' },
    { token: 'label-large', exemplo: 'Enviar sugestão', uso: 'Botões, links de navegação e sobretítulos' },
    { token: 'label-medium', exemplo: 'Aguardando avaliação', uso: 'Selos e etiquetas' },
  ];

  /** Tamanho e altura de linha medidos na tela, por token. */
  protected readonly medidas = signal<Record<string, string>>({});

  private readonly amostras = viewChildren<ElementRef<HTMLElement>>('amostra');

  constructor() {
    afterNextRender(() => {
      const medidas: Record<string, string> = {};
      for (const amostra of this.amostras()) {
        const elemento = amostra.nativeElement;
        const estilo = getComputedStyle(elemento);
        const token = elemento.dataset['token'] ?? '';
        medidas[token] = estilo.fontSize ? `${estilo.fontSize} / ${estilo.lineHeight} · peso ${estilo.fontWeight}` : '';
      }
      this.medidas.set(medidas);
    });
  }
}
