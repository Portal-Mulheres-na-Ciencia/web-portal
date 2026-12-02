import { Area } from '../core/area';
import { Cientista } from '../core/cientista';
import { Premio } from '../core/premio';

/*
 * Dados de exemplo usados nos testes automáticos (o site busca os dados reais na API).
 * São os mesmos do script dados.sql do back-end, com os mesmos ids.
 * Quando só o ano de nascimento é conhecido, a data usa 1º de janeiro: a interface exibe apenas o ano.
 */

const fisica: Area = { id: 1, nome: 'Física', descricao: 'Matéria, energia e as leis da natureza.', cientistas: [] };
const quimica: Area = { id: 2, nome: 'Química', descricao: 'Composição e transformação das substâncias.', cientistas: [] };
const biologia: Area = { id: 3, nome: 'Biologia', descricao: 'Seres vivos, da molécula ao ecossistema.', cientistas: [] };
const saude: Area = { id: 4, nome: 'Saúde', descricao: 'Medicina, genética e saúde pública.', cientistas: [] };
const matematica: Area = { id: 5, nome: 'Matemática', descricao: 'Estruturas, padrões e raciocínio formal.', cientistas: [] };
const computacao: Area = { id: 6, nome: 'Computação', descricao: 'Algoritmos, programação e sistemas.', cientistas: [] };

export const AREAS: Area[] = [fisica, quimica, biologia, saude, matematica, computacao];

const nobelFisica: Premio = { id: 1, nome: 'Prêmio Nobel de Física', concedente: 'Academia Real das Ciências da Suécia' };
const nobelQuimica: Premio = { id: 2, nome: 'Prêmio Nobel de Química', concedente: 'Academia Real das Ciências da Suécia' };
const unesco: Premio = { id: 3, nome: 'Prêmio UNESCO de Ciência', concedente: 'UNESCO' };
const loreal: Premio = { id: 4, nome: "Prêmio L'Oréal-UNESCO para Mulheres na Ciência", concedente: "Fundação L'Oréal e UNESCO" };
const liberdade: Premio = { id: 5, nome: 'Medalha Presidencial da Liberdade', concedente: 'Presidência dos Estados Unidos' };
const turing: Premio = { id: 6, nome: 'Prêmio Turing', concedente: 'Association for Computing Machinery' };
const fermi: Premio = { id: 7, nome: 'Prêmio Enrico Fermi', concedente: 'Comissão de Energia Atômica dos EUA' };
const wolfFisica: Premio = { id: 8, nome: 'Prêmio Wolf de Física', concedente: 'Fundação Wolf' };
const medalhaCiencia: Premio = { id: 9, nome: 'Medalha Nacional de Ciência', concedente: 'Presidência dos Estados Unidos' };
const nobelMedicina: Premio = { id: 10, nome: 'Prêmio Nobel de Fisiologia ou Medicina', concedente: 'Instituto Karolinska' };
const nobelPaz: Premio = { id: 11, nome: 'Prêmio Nobel da Paz', concedente: 'Comitê Norueguês do Nobel' };
const fields: Premio = { id: 12, nome: 'Medalha Fields', concedente: 'União Matemática Internacional' };

/** Cria um cientista com os vínculos de volta (prêmio → cientista, área → cientistas). */
function cientista(dados: Omit<Cientista, 'premios'> & { premios: { premio: Premio; ano: number }[] }): Cientista {
  const resultado = { ...dados, premios: [] } as Cientista;
  resultado.premios = dados.premios.map((p) => ({ ...p, cientista: resultado }));
  resultado.areas.forEach((area) => area.cientistas.push(resultado));
  return resultado;
}

export const CIENTISTAS: Cientista[] = [
  cientista({
    id: 1,
    nome: 'Marie Curie',
    biografia:
      'Física e química nascida em Varsóvia e radicada na França. Pioneira no estudo da radioatividade — termo que ela mesma cunhou —, foi a primeira mulher a receber um Prêmio Nobel e a única pessoa premiada em duas ciências diferentes.',
    instituicao: 'Universidade de Paris',
    dataNascimento: new Date(1867, 10, 7),
    dataFalecimento: new Date(1934, 6, 4),
    nacionalidade: 'Polonesa e francesa',
    areas: [fisica, quimica],
    contribuicoes: [
      {
        id: 1,
        ano: 1898,
        titulo: 'Descoberta do polônio e do rádio',
        descricao: 'Com Pierre Curie, identificou dois novos elementos químicos a partir do minério de urânio.',
        autores: [],
        linkReferencia: 'https://www.nobelprize.org/prizes/physics/1903/marie-curie/biographical/',
      },
      {
        id: 2,
        ano: 1910,
        titulo: 'Isolamento do rádio metálico',
        descricao: 'Obteve o rádio em forma pura, confirmando definitivamente sua existência como elemento.',
        autores: [],
        linkReferencia: 'https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/facts/',
      },
    ],
    premios: [
      { premio: nobelFisica, ano: 1903 },
      { premio: nobelQuimica, ano: 1911 },
    ],
  }),
  cientista({
    id: 2,
    nome: 'Bertha Lutz',
    biografia:
      'Bióloga especializada em anfíbios, atuou por décadas no Museu Nacional. Foi uma das principais lideranças do movimento pelo voto feminino no Brasil e defendeu a igualdade de gênero na fundação das Nações Unidas.',
    instituicao: 'Museu Nacional',
    dataNascimento: new Date(1894, 7, 2),
    dataFalecimento: new Date(1976, 8, 16),
    nacionalidade: 'Brasileira',
    areas: [biologia],
    contribuicoes: [
      {
        id: 3,
        ano: 1919,
        titulo: 'Ingresso no Museu Nacional',
        descricao: 'Aprovada em concurso público, tornou-se uma das primeiras mulheres no serviço público brasileiro.',
        autores: [],
        linkReferencia: '',
      },
      {
        id: 4,
        ano: 1945,
        titulo: 'Igualdade de gênero na Carta da ONU',
        descricao: 'Como delegada do Brasil na Conferência de São Francisco, defendeu a menção à igualdade entre homens e mulheres.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [],
  }),
  cientista({
    id: 3,
    nome: 'Johanna Döbereiner',
    biografia:
      'Agrônoma nascida na antiga Tchecoslováquia e naturalizada brasileira. Suas pesquisas sobre bactérias fixadoras de nitrogênio permitiram cultivar soja no Brasil com menos adubo químico.',
    instituicao: 'Embrapa Agrobiologia',
    dataNascimento: new Date(1924, 10, 28),
    dataFalecimento: new Date(2000, 9, 5),
    nacionalidade: 'Brasileira',
    areas: [biologia],
    contribuicoes: [
      {
        id: 5,
        ano: 1976,
        titulo: 'Bactérias fixadoras de nitrogênio em gramíneas',
        descricao: 'Demonstrou a associação entre bactérias do solo e gramíneas tropicais na fixação biológica de nitrogênio.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [{ premio: unesco, ano: 1989 }],
  }),
  cientista({
    id: 4,
    nome: 'Nise da Silveira',
    biografia:
      'Psiquiatra alagoana, recusou tratamentos agressivos como o eletrochoque e propôs o cuidado por meio da arte e do afeto. Sua obra transformou a forma como o Brasil trata a saúde mental.',
    instituicao: 'Centro Psiquiátrico Pedro II',
    dataNascimento: new Date(1905, 1, 15),
    dataFalecimento: new Date(1999, 9, 30),
    nacionalidade: 'Brasileira',
    areas: [saude],
    contribuicoes: [
      {
        id: 6,
        ano: 1946,
        titulo: 'Seção de Terapêutica Ocupacional',
        descricao: 'Criou ateliês de pintura e modelagem como forma de tratamento no hospital do Engenho de Dentro.',
        autores: [],
        linkReferencia: '',
      },
      {
        id: 7,
        ano: 1952,
        titulo: 'Museu de Imagens do Inconsciente',
        descricao: 'Fundou o museu que reúne e estuda a produção artística dos pacientes.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [],
  }),
  cientista({
    id: 5,
    nome: 'Graziela Barroso',
    biografia:
      'Botânica sul-mato-grossense, começou a carreira científica aos 30 anos e se tornou referência na classificação de plantas brasileiras, formando gerações de taxonomistas.',
    instituicao: 'Jardim Botânico do Rio de Janeiro',
    dataNascimento: new Date(1912, 3, 11),
    dataFalecimento: new Date(2003, 4, 5),
    nacionalidade: 'Brasileira',
    areas: [biologia],
    contribuicoes: [
      {
        id: 8,
        ano: 1978,
        titulo: 'Sistemática de Angiospermas do Brasil',
        descricao: 'Primeiro volume da obra de referência sobre a classificação das plantas com flores do país.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [],
  }),
  cientista({
    id: 6,
    nome: 'Mayana Zatz',
    biografia:
      'Geneticista, coordena o Centro de Estudos do Genoma Humano e Células-Tronco da USP. É referência mundial no estudo de doenças neuromusculares, como as distrofias musculares.',
    instituicao: 'Universidade de São Paulo',
    dataNascimento: new Date(1947, 6, 16),
    nacionalidade: 'Brasileira',
    areas: [biologia, saude],
    contribuicoes: [
      {
        id: 9,
        ano: 2000,
        titulo: 'Centro de Estudos do Genoma Humano',
        descricao: 'Coordena o centro que pesquisa doenças genéticas e oferece aconselhamento a famílias.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [{ premio: loreal, ano: 2001 }],
  }),
  cientista({
    id: 7,
    nome: 'Jaqueline Goes de Jesus',
    biografia:
      'Biomédica baiana, integrou a equipe que sequenciou o genoma do novo coronavírus no Brasil apenas 48 horas após a confirmação do primeiro caso no país.',
    instituicao: 'Instituto de Medicina Tropical da USP',
    dataNascimento: new Date(1989, 0, 1),
    nacionalidade: 'Brasileira',
    areas: [saude, biologia],
    contribuicoes: [
      {
        id: 10,
        ano: 2020,
        titulo: 'Sequenciamento do SARS-CoV-2 no Brasil',
        descricao: 'Sequenciamento rápido que ajudou a acompanhar a chegada e a disseminação do vírus.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [],
  }),
  cientista({
    id: 8,
    nome: 'Rosalind Franklin',
    biografia:
      'Química britânica especialista em difração de raios X. Suas imagens do DNA foram decisivas para a descoberta da estrutura em dupla hélice.',
    instituicao: "King's College London",
    dataNascimento: new Date(1920, 6, 25),
    dataFalecimento: new Date(1958, 3, 16),
    nacionalidade: 'Britânica',
    areas: [quimica, biologia],
    contribuicoes: [
      {
        id: 11,
        ano: 1952,
        titulo: 'Fotografia 51',
        descricao: 'Imagem de difração de raios X que revelou a forma helicoidal do DNA.',
        autores: [],
        linkReferencia: '',
      },
      {
        id: 12,
        ano: 1953,
        titulo: 'Artigo sobre a estrutura do DNA na Nature',
        descricao: 'Publicado na mesma edição dos artigos de Watson, Crick e Wilkins.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [],
  }),
  cientista({
    id: 9,
    nome: 'Ada Lovelace',
    biografia:
      'Matemática inglesa, escreveu notas sobre a Máquina Analítica de Charles Babbage nas quais descreveu o que é considerado o primeiro algoritmo feito para ser executado por uma máquina.',
    instituicao: 'Pesquisadora independente',
    dataNascimento: new Date(1815, 11, 10),
    dataFalecimento: new Date(1852, 10, 27),
    nacionalidade: 'Britânica',
    areas: [matematica, computacao],
    contribuicoes: [
      {
        id: 13,
        ano: 1843,
        titulo: 'Notas sobre a Máquina Analítica',
        descricao: 'Inclui um algoritmo para calcular números de Bernoulli e a ideia de máquinas que vão além do cálculo.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [],
  }),
  cientista({
    id: 10,
    nome: 'Katherine Johnson',
    biografia:
      'Matemática da NASA, calculou trajetórias de voos espaciais tripulados dos Estados Unidos. Sua história ganhou destaque com o livro e o filme “Estrelas Além do Tempo”.',
    instituicao: 'NASA',
    dataNascimento: new Date(1918, 7, 26),
    dataFalecimento: new Date(2020, 1, 24),
    nacionalidade: 'Estadunidense',
    areas: [matematica],
    contribuicoes: [
      {
        id: 14,
        ano: 1961,
        titulo: 'Trajetória do voo de Alan Shepard',
        descricao: 'Análise de trajetória do primeiro voo espacial tripulado dos Estados Unidos.',
        autores: [],
        linkReferencia: '',
      },
      {
        id: 15,
        ano: 1962,
        titulo: 'Verificação do voo orbital de John Glenn',
        descricao: 'Conferiu à mão os cálculos de computador da primeira órbita tripulada estadunidense.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [{ premio: liberdade, ano: 2015 }],
  }),
  cientista({
    id: 11,
    nome: 'Emmy Noether',
    biografia:
      'Matemática alemã, fundamental para a álgebra abstrata. O teorema que leva seu nome liga simetrias da natureza a leis de conservação e é base da física moderna.',
    instituicao: 'Universidade de Göttingen',
    dataNascimento: new Date(1882, 2, 23),
    dataFalecimento: new Date(1935, 3, 14),
    nacionalidade: 'Alemã',
    areas: [matematica, fisica],
    contribuicoes: [
      {
        id: 16,
        ano: 1918,
        titulo: 'Teorema de Noether',
        descricao: 'Mostra que cada simetria contínua de um sistema físico corresponde a uma grandeza conservada.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [],
  }),
  cientista({
    id: 12,
    nome: 'Grace Hopper',
    biografia:
      'Matemática e oficial da Marinha dos Estados Unidos, foi uma das pioneiras da programação. Defendeu que os computadores fossem programados com palavras, e não só com números, ideia que levou às linguagens de programação modernas.',
    instituicao: 'Marinha dos Estados Unidos',
    dataNascimento: new Date(1906, 11, 9),
    dataFalecimento: new Date(1992, 0, 1),
    nacionalidade: 'Estadunidense',
    areas: [computacao, matematica],
    contribuicoes: [
      {
        id: 17,
        ano: 1952,
        titulo: 'Compilador A-0',
        descricao: 'Criou um dos primeiros compiladores, programa que traduz instruções escritas por pessoas em código de máquina.',
        autores: [],
        linkReferencia: '',
      },
      {
        id: 18,
        ano: 1959,
        titulo: 'Linguagem COBOL',
        descricao: 'Participou da criação do COBOL, linguagem para sistemas de empresas escrita com palavras próximas do inglês.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [{ premio: liberdade, ano: 2016 }],
  }),
  cientista({
    id: 13,
    nome: 'Margaret Hamilton',
    biografia:
      'Cientista da computação estadunidense, dirigiu no MIT o desenvolvimento do software de bordo do programa Apollo. Ajudou a criar o termo “engenharia de software” e a tratar a programação como uma disciplina da engenharia.',
    instituicao: 'Instituto de Tecnologia de Massachusetts (MIT)',
    dataNascimento: new Date(1936, 7, 17),
    nacionalidade: 'Estadunidense',
    areas: [computacao],
    contribuicoes: [
      {
        id: 19,
        ano: 1969,
        titulo: 'Software de voo da Apollo 11',
        descricao: 'Liderou a equipe que escreveu o software de bordo usado no primeiro pouso tripulado na Lua.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [{ premio: liberdade, ano: 2016 }],
  }),
  cientista({
    id: 14,
    nome: 'Barbara Liskov',
    biografia:
      'Cientista da computação estadunidense, foi uma das primeiras mulheres a obter um doutorado em Ciência da Computação nos Estados Unidos. Seus trabalhos sobre abstração de dados e sistemas distribuídos influenciam a forma como se programa até hoje.',
    instituicao: 'Instituto de Tecnologia de Massachusetts (MIT)',
    dataNascimento: new Date(1939, 10, 7),
    nacionalidade: 'Estadunidense',
    areas: [computacao],
    contribuicoes: [
      {
        id: 20,
        ano: 1974,
        titulo: 'Linguagem CLU',
        descricao: 'Criou uma linguagem que introduziu a abstração de dados, base da programação orientada a objetos.',
        autores: [],
        linkReferencia: '',
      },
      {
        id: 21,
        ano: 1987,
        titulo: 'Princípio de substituição de Liskov',
        descricao: 'Regra segundo a qual um subtipo deve poder ocupar o lugar do seu tipo sem mudar o funcionamento do programa.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [{ premio: turing, ano: 2008 }],
  }),
  cientista({
    id: 15,
    nome: 'Fei-Fei Li',
    biografia:
      'Cientista da computação nascida em Pequim e criada nos Estados Unidos. Professora em Stanford, é referência em visão computacional, área que ensina computadores a reconhecer o que aparece em imagens.',
    instituicao: 'Universidade Stanford',
    dataNascimento: new Date(1976, 6, 3),
    nacionalidade: 'Chinesa e estadunidense',
    areas: [computacao],
    contribuicoes: [
      {
        id: 22,
        ano: 2009,
        titulo: 'Base de imagens ImageNet',
        descricao: 'Liderou a criação de uma base com milhões de imagens organizadas, que impulsionou a visão computacional.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [],
  }),
  cientista({
    id: 16,
    nome: 'Lise Meitner',
    biografia:
      'Física austríaca, trabalhou por três décadas em Berlim e precisou fugir do nazismo em 1938. No exílio na Suécia, explicou o processo de fissão nuclear. O elemento químico meitnério recebeu esse nome em sua homenagem.',
    instituicao: 'Instituto Kaiser Wilhelm de Química',
    dataNascimento: new Date(1878, 10, 7),
    dataFalecimento: new Date(1968, 9, 27),
    nacionalidade: 'Austríaca e sueca',
    areas: [fisica],
    contribuicoes: [
      {
        id: 23,
        ano: 1939,
        titulo: 'Explicação da fissão nuclear',
        descricao: 'Com Otto Frisch, explicou que o núcleo do urânio se divide em dois ao absorver um nêutron e libera muita energia.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [{ premio: fermi, ano: 1966 }],
  }),
  cientista({
    id: 17,
    nome: 'Chien-Shiung Wu',
    biografia:
      'Física nascida na China e radicada nos Estados Unidos, especialista em física nuclear experimental. Seu experimento mais famoso provou que uma lei considerada universal na física não valia em todos os casos.',
    instituicao: 'Universidade Columbia',
    dataNascimento: new Date(1912, 4, 31),
    dataFalecimento: new Date(1997, 1, 16),
    nacionalidade: 'Chinesa e estadunidense',
    areas: [fisica],
    contribuicoes: [
      {
        id: 24,
        ano: 1957,
        titulo: 'Experimento de Wu',
        descricao: 'Mostrou que certas reações nucleares distinguem esquerda e direita, derrubando a conservação da paridade.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [{ premio: wolfFisica, ano: 1978 }],
  }),
  cientista({
    id: 18,
    nome: 'Vera Rubin',
    biografia:
      'Astrônoma estadunidense, estudou o movimento das estrelas dentro das galáxias. Suas medições mostraram que existe muito mais massa no universo do que a que conseguimos ver, a chamada matéria escura.',
    instituicao: 'Instituição Carnegie de Washington',
    dataNascimento: new Date(1928, 6, 23),
    dataFalecimento: new Date(2016, 11, 25),
    nacionalidade: 'Estadunidense',
    areas: [fisica],
    contribuicoes: [
      {
        id: 25,
        ano: 1970,
        titulo: 'Curvas de rotação das galáxias',
        descricao: 'Mediu a velocidade das estrelas em galáxias espirais e encontrou forte evidência de matéria escura.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [{ premio: medalhaCiencia, ano: 1993 }],
  }),
  cientista({
    id: 19,
    nome: 'Márcia Barbosa',
    biografia:
      'Física carioca radicada no Rio Grande do Sul, professora da UFRGS. Estuda as propriedades incomuns da água e é uma das vozes mais ativas pela presença de mulheres na ciência brasileira.',
    instituicao: 'Universidade Federal do Rio Grande do Sul',
    nacionalidade: 'Brasileira',
    areas: [fisica],
    contribuicoes: [
      {
        id: 26,
        ano: 2013,
        titulo: 'Pesquisa sobre as anomalias da água',
        descricao: 'Estudo do comportamento incomum da água, que fica menos densa ao congelar, ao contrário da maioria dos líquidos.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [{ premio: loreal, ano: 2013 }],
  }),
  cientista({
    id: 20,
    nome: 'Dorothy Hodgkin',
    biografia:
      'Química britânica, aperfeiçoou a cristalografia de raios X para descobrir a forma de moléculas importantes para a saúde, como a penicilina, a vitamina B12 e a insulina.',
    instituicao: 'Universidade de Oxford',
    dataNascimento: new Date(1910, 4, 12),
    dataFalecimento: new Date(1994, 6, 29),
    nacionalidade: 'Britânica',
    areas: [quimica, biologia],
    contribuicoes: [
      {
        id: 27,
        ano: 1945,
        titulo: 'Estrutura da penicilina',
        descricao: 'Determinou por cristalografia de raios X a estrutura tridimensional da penicilina.',
        autores: [],
        linkReferencia: '',
      },
      {
        id: 28,
        ano: 1956,
        titulo: 'Estrutura da vitamina B12',
        descricao: 'Revelou a estrutura da vitamina B12, trabalho reconhecido com o Nobel de Química.',
        autores: [],
        linkReferencia: 'https://www.nobelprize.org/prizes/chemistry/1964/hodgkin/facts/',
      },
    ],
    premios: [{ premio: nobelQuimica, ano: 1964 }],
  }),
  cientista({
    id: 21,
    nome: 'Emmanuelle Charpentier',
    biografia:
      'Microbiologista francesa, estuda as bactérias e a forma como elas se defendem dos vírus. Essa pesquisa deu origem a uma técnica de edição genética que revolucionou a biologia e a medicina.',
    instituicao: 'Unidade Max Planck para a Ciência dos Patógenos',
    dataNascimento: new Date(1968, 11, 11),
    nacionalidade: 'Francesa',
    areas: [biologia, quimica],
    contribuicoes: [
      {
        id: 29,
        ano: 2012,
        titulo: 'Edição genética com CRISPR-Cas9',
        descricao: 'Com Jennifer Doudna, transformou um mecanismo de defesa das bactérias em uma ferramenta para editar o DNA.',
        autores: [],
        linkReferencia: 'https://www.nobelprize.org/prizes/chemistry/2020/charpentier/facts/',
      },
    ],
    premios: [{ premio: nobelQuimica, ano: 2020 }],
  }),
  cientista({
    id: 22,
    nome: 'Tu Youyou',
    biografia:
      'Química farmacêutica chinesa, pesquisou a medicina tradicional do seu país em busca de um tratamento contra a malária. Foi a primeira mulher chinesa a receber um Prêmio Nobel em uma área científica.',
    instituicao: 'Academia Chinesa de Medicina Tradicional',
    dataNascimento: new Date(1930, 11, 30),
    nacionalidade: 'Chinesa',
    areas: [saude, quimica],
    contribuicoes: [
      {
        id: 30,
        ano: 1972,
        titulo: 'Descoberta da artemisinina',
        descricao: 'Isolou de uma planta medicinal a artemisinina, base de remédios que salvaram milhões de vidas contra a malária.',
        autores: [],
        linkReferencia: 'https://www.nobelprize.org/prizes/medicine/2015/tu/facts/',
      },
    ],
    premios: [{ premio: nobelMedicina, ano: 2015 }],
  }),
  cientista({
    id: 23,
    nome: 'Wangari Maathai',
    biografia:
      'Bióloga queniana, foi a primeira mulher da África Oriental e Central a obter um doutorado. Uniu a proteção do meio ambiente à defesa dos direitos das mulheres e foi a primeira africana a receber o Prêmio Nobel da Paz.',
    instituicao: 'Universidade de Nairóbi',
    dataNascimento: new Date(1940, 3, 1),
    dataFalecimento: new Date(2011, 8, 25),
    nacionalidade: 'Queniana',
    areas: [biologia],
    contribuicoes: [
      {
        id: 31,
        ano: 1977,
        titulo: 'Movimento Cinturão Verde',
        descricao: 'Fundou o movimento que reuniu mulheres quenianas para plantar milhões de árvores e combater o desmatamento.',
        autores: [],
        linkReferencia: 'https://www.nobelprize.org/prizes/peace/2004/maathai/facts/',
      },
    ],
    premios: [{ premio: nobelPaz, ano: 2004 }],
  }),
  cientista({
    id: 24,
    nome: 'Maryam Mirzakhani',
    biografia:
      'Matemática iraniana, professora da Universidade Stanford. Estudou a geometria de superfícies curvas e foi a primeira mulher a receber a Medalha Fields, o prêmio mais importante da matemática.',
    instituicao: 'Universidade Stanford',
    dataNascimento: new Date(1977, 4, 12),
    dataFalecimento: new Date(2017, 6, 14),
    nacionalidade: 'Iraniana',
    areas: [matematica],
    contribuicoes: [
      {
        id: 32,
        ano: 2004,
        titulo: 'Contagem de geodésicas em superfícies curvas',
        descricao: 'Na tese de doutorado em Harvard, mostrou como contar as curvas fechadas mais simples sobre superfícies curvas.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [{ premio: fields, ano: 2014 }],
  }),
  cientista({
    id: 25,
    nome: 'Elza Furtado Gomide',
    biografia:
      'Matemática brasileira, dedicou cinquenta anos à Universidade de São Paulo, onde foi a primeira mulher a obter o doutorado em Matemática. Chefiou o Departamento de Matemática e ajudou a formar gerações de professores.',
    instituicao: 'Universidade de São Paulo',
    dataNascimento: new Date(1925, 7, 20),
    dataFalecimento: new Date(2013, 9, 26),
    nacionalidade: 'Brasileira',
    areas: [matematica],
    contribuicoes: [
      {
        id: 33,
        ano: 1950,
        titulo: 'Doutorado sobre o teorema de Artin-Weil',
        descricao: 'Primeiro doutorado em Matemática obtido por uma mulher na USP, com tese na área de teoria dos números.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [],
  }),
  cientista({
    id: 26,
    nome: 'Zilda Arns',
    biografia:
      'Médica pediatra e sanitarista catarinense, dedicou a vida à saúde das crianças mais pobres. Fundou a Pastoral da Criança, que levou cuidados básicos a milhões de famílias, e morreu no terremoto do Haiti, onde estava em missão.',
    instituicao: 'Pastoral da Criança',
    dataNascimento: new Date(1934, 7, 25),
    dataFalecimento: new Date(2010, 0, 12),
    nacionalidade: 'Brasileira',
    areas: [saude],
    contribuicoes: [
      {
        id: 34,
        ano: 1983,
        titulo: 'Fundação da Pastoral da Criança',
        descricao: 'Criou a rede de voluntários que ensina às famílias cuidados simples, como o soro caseiro, contra a mortalidade infantil.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [],
  }),
  cientista({
    id: 27,
    nome: 'Cristiane Norbiato Targa',
    biografia:
      'Professora do Instituto Federal de Minas Gerais, campus Sabará, desde 2013, no curso de Sistemas de Informação. Antes lecionou na Universidade Federal Fluminense e na Universidade Federal de Ouro Preto. Mestre em Computação Aplicada e Automação pela UFF, pesquisa banco de dados e mineração de dados e atua em projetos de extensão que levam programação e robótica a meninas da rede pública e divulgam o trabalho de mulheres na ciência.',
    instituicao: 'Instituto Federal de Minas Gerais – Campus Sabará',
    nacionalidade: 'Brasileira',
    areas: [computacao],
    contribuicoes: [
      {
        id: 35,
        ano: 2004,
        titulo: 'Contagem direta na mineração de itens frequentes',
        descricao: 'Artigo apresentado em conferência internacional em Zaragoza com técnica mais rápida para achar padrões em grandes bases.',
        autores: [],
        linkReferencia: '',
      },
      {
        id: 36,
        ano: 2016,
        titulo: 'Meninas Digitais – IFMG Sabará',
        descricao: 'Projeto de extensão que apresenta a tecnologia a alunas do ensino médio de Sabará e apoia as estudantes do curso.',
        autores: [],
        linkReferencia: '',
      },
      {
        id: 37,
        ano: 2019,
        titulo: 'PS4W – Programa Sabará for Women',
        descricao: 'Programa apoiado pelo CNPq que leva programação e robótica a alunas de escolas públicas de Sabará.',
        autores: [],
        linkReferencia: '',
      },
      {
        id: 38,
        ano: 2022,
        titulo: 'DAMAS – Mulheres em áreas de STEM',
        descricao: 'Projeto do IFMG que reúne e divulga dados sobre mulheres brasileiras em ciência, tecnologia, engenharia e matemática.',
        autores: [],
        linkReferencia: '',
      },
    ],
    premios: [],
  }),
];
