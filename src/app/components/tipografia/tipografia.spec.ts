import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TipografiaPage } from './tipografia';

describe('TipografiaPage', () => {
  let elemento: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TipografiaPage],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(TipografiaPage);
    await fixture.whenStable();
    elemento = fixture.nativeElement as HTMLElement;
  });

  it('deve apresentar as duas fontes do site', () => {
    const nomes = Array.from(elemento.querySelectorAll('.nome-fonte')).map((p) => p.textContent?.trim());
    expect(nomes).toEqual(['Fraunces', 'Inter']);
  });

  it('deve mostrar a escala de texto com um exemplo para cada estilo', () => {
    const tokens = Array.from(elemento.querySelectorAll('.escala code')).map((c) => c.textContent?.trim());
    expect(tokens).toContain('display-small');
    expect(tokens).toContain('body-small');
    expect(elemento.querySelectorAll('.escala .exemplo').length).toBe(tokens.length);
  });

  it('deve ter link para a paleta de cores', () => {
    expect(elemento.querySelector('a[href="/cores"]')).toBeTruthy();
  });
});
