import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SobrePage } from './sobre';

describe('SobrePage', () => {
  let elemento: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SobrePage],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(SobrePage);
    await fixture.whenStable();
    elemento = fixture.nativeElement as HTMLElement;
  });

  it('deve mostrar a missão, a visão e os seis valores', () => {
    expect(elemento.querySelector('h1')?.textContent).toContain('Por que mulheres na ciência?');
    expect(elemento.textContent).toContain('Missão');
    expect(elemento.textContent).toContain('Visão');
    expect(elemento.querySelectorAll('.valores li').length).toBe(6);
  });

  it('deve listar a equipe e levar ao catálogo e ao formulário de sugestão', () => {
    expect(elemento.querySelectorAll('.equipe li').length).toBe(6);
    const links = Array.from(elemento.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(links).toContain('/cientistas');
    expect(links).toContain('/sugerir');
    expect(links).toContain('/cientista/8');
  });
});
