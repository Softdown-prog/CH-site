export interface DemonstrationMedia { title: string; description: string; kind: 'image' | 'video'; src: string; poster?: string; seconds?: number; loop?: boolean; width: number; height: number; }
export interface DemonstrationStudy { id: string; title: string; description: string; items: [DemonstrationMedia, ...DemonstrationMedia[]]; }
export interface DemonstrationCategory { id: string; title: string; description: string; studies: DemonstrationStudy[]; }
export const demonstrationLibrary: DemonstrationCategory[] = [
  {
    "id": "criaturas",
    "title": "Criaturas e bestiário",
    "description": "Criação procedural, leitura visual, escala e animação direcional de criaturas.",
    "studies": [
      {
        "id": "cacto",
        "title": "Brotinho de cacto",
        "description": "Escala e movimento em quatro direções.",
        "items": [
          {
            "title": "Brotinho de cacto",
            "description": "Ciclo em quatro direções com contexto de escala.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/cacto-animacao.mp4",
            "poster": "/demonstracoes/biblioteca/cacto-animacao-poster.webp",
            "seconds": 1.19,
            "loop": true,
            "width": 896,
            "height": 904
          }
        ]
      },
      {
        "id": "besouro",
        "title": "Besouro da areia",
        "description": "Bestiário procedural e locomoção.",
        "items": [
          {
            "title": "Besouro da areia",
            "description": "Locomoção em quatro direções e escala no bestiário.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/besouro-areia-animacao.mp4",
            "poster": "/demonstracoes/biblioteca/besouro-areia-animacao-poster.webp",
            "seconds": 0.6,
            "loop": true,
            "width": 896,
            "height": 844
          }
        ]
      },
      {
        "id": "vibora",
        "title": "Víbora-de-chifre",
        "description": "Leitura da silhueta e ciclo de locomoção.",
        "items": [
          {
            "title": "Víbora-de-chifre: locomoção",
            "description": "Animação em quatro direções.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/vibora-animacao.mp4",
            "poster": "/demonstracoes/biblioteca/vibora-animacao-poster.webp",
            "seconds": 0.6,
            "loop": true,
            "width": 510,
            "height": 534
          },
          {
            "title": "Víbora-de-chifre: estudo de leitura",
            "description": "Variações em quatro direções e escala de jogo.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/vibora-estudo-escala.webp",
            "width": 850,
            "height": 744
          }
        ]
      },
      {
        "id": "rato",
        "title": "Rato das dunas",
        "description": "Estudos de escala e animação.",
        "items": [
          {
            "title": "Rato das dunas: animação",
            "description": "Ciclo de caminhada em quatro direções.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/rato-dunas-animacao.mp4",
            "poster": "/demonstracoes/biblioteca/rato-dunas-animacao-poster.webp",
            "seconds": 0.6,
            "loop": true,
            "width": 510,
            "height": 534
          },
          {
            "title": "Rato das dunas: estudo de leitura",
            "description": "Comparativo interno de versões e escala.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/rato-dunas-estudo-escala.webp",
            "width": 850,
            "height": 744
          }
        ]
      },
      {
        "id": "coral",
        "title": "Caranguejo de coral",
        "description": "Movimentos em múltiplas orientações.",
        "items": [
          {
            "title": "Caranguejo de coral",
            "description": "Estudo de movimento em frente, costas e laterais.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/caranguejo-coral-movimentos.mp4",
            "poster": "/demonstracoes/biblioteca/caranguejo-coral-movimentos-poster.webp",
            "seconds": 1.44,
            "loop": true,
            "width": 640,
            "height": 188
          }
        ]
      }
    ]
  },
  {
    "id": "personagens",
    "title": "Personagens e sprites",
    "description": "Pipeline 2D/3D, exportação de sprites e animações de caminhada e ataque.",
    "studies": [
      {
        "id": "mago",
        "title": "Mago",
        "description": "Pranchas e revisão de ciclos de caminhada e ataque.",
        "items": [
          {
            "title": "Revisão da caminhada de costas",
            "description": "Comparação interna entre versão em produção e candidata.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/mago-caminhada-costas.mp4",
            "poster": "/demonstracoes/biblioteca/mago-caminhada-costas-poster.webp",
            "seconds": 0.96,
            "loop": true,
            "width": 490,
            "height": 310
          },
          {
            "title": "Prancha da caminhada de costas",
            "description": "Oito quadros organizados em faixa.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/mago-prancha-costas.webp",
            "width": 768,
            "height": 96
          },
          {
            "title": "Ataque de energia",
            "description": "Ciclo de ataque em quatro direções.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/mago-ataque-energia.mp4",
            "poster": "/demonstracoes/biblioteca/mago-ataque-energia-poster.webp",
            "seconds": 0.81,
            "loop": true,
            "width": 480,
            "height": 502
          },
          {
            "title": "Prancha de ataque",
            "description": "Sequência de quadros para integração 2D.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/mago-prancha-ataque.webp",
            "width": 768,
            "height": 384
          }
        ]
      },
      {
        "id": "pirata",
        "title": "Pirata esqueleto",
        "description": "Do render isolado ao ciclo direcional, com escala e materiais.",
        "items": [
          {
            "title": "Pirata: CH Blender em quatro vistas",
            "description": "Caminhada pré-renderizada em quatro orientações.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/pirata-ch-blender-quatro-vistas.mp4",
            "poster": "/demonstracoes/biblioteca/pirata-ch-blender-quatro-vistas-poster.webp",
            "seconds": 1,
            "loop": true,
            "width": 472,
            "height": 466
          },
          {
            "title": "Pirata: render isolado",
            "description": "Estudo de volume, materiais e forma.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/pirata-render.webp",
            "width": 288,
            "height": 288
          },
          {
            "title": "Pirata: caminhada no A7",
            "description": "Ciclo em quatro direções.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/pirata-caminhada-a7.mp4",
            "poster": "/demonstracoes/biblioteca/pirata-caminhada-a7-poster.webp",
            "seconds": 1,
            "loop": true,
            "width": 480,
            "height": 480
          },
          {
            "title": "Prancha do pirata",
            "description": "Quadros de animação organizados em grade.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/pirata-prancha.webp",
            "width": 384,
            "height": 192
          },
          {
            "title": "Pirata em escala de jogo",
            "description": "Comparação interna de escala com o cavaleiro.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/pirata-escala-terrania.webp",
            "width": 713,
            "height": 458
          },
          {
            "title": "Pirata: estudo de iluminação",
            "description": "Comparação de iluminação entre renderizadores e ajustes.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/pirata-estudo-iluminacao.webp",
            "width": 789,
            "height": 429
          },
          {
            "title": "Pirata: ciclo de caminhada",
            "description": "Prancha animada com quatro direções.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/pirata-caminhada-quatro-vistas.mp4",
            "poster": "/demonstracoes/biblioteca/pirata-caminhada-quatro-vistas-poster.webp",
            "seconds": 1,
            "loop": true,
            "width": 394,
            "height": 406
          }
        ]
      },
      {
        "id": "golem",
        "title": "Golem mineiro",
        "description": "Variações internas do render, pranchas e animação de quatro vistas.",
        "items": [
          {
            "title": "Golem: detalhe em movimento",
            "description": "Estudo ampliado do personagem.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/golem-animacao-detalhe.mp4",
            "poster": "/demonstracoes/biblioteca/golem-animacao-detalhe-poster.webp",
            "seconds": 1.2,
            "loop": true,
            "width": 480,
            "height": 480
          },
          {
            "title": "Golem: quatro vistas",
            "description": "Silhueta, armadura e ferramenta em quatro orientações.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/golem-quatro-vistas.webp",
            "width": 864,
            "height": 864
          },
          {
            "title": "Golem: animação em quatro vistas",
            "description": "Ciclo animado e revisão de orientação.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/golem-animacao-quatro-vistas.mp4",
            "poster": "/demonstracoes/biblioteca/golem-animacao-quatro-vistas-poster.webp",
            "seconds": 1.2,
            "loop": true,
            "width": 528,
            "height": 552
          },
          {
            "title": "Golem mineiro: revisão no Flask",
            "description": "Comparativo interno de versões do render.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/golem-comparacao-flask.webp",
            "width": 668,
            "height": 500
          },
          {
            "title": "Golem: revisão de movimento",
            "description": "Ciclo e orientação em quatro vistas.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/golem-revisao-movimento.mp4",
            "poster": "/demonstracoes/biblioteca/golem-revisao-movimento-poster.webp",
            "seconds": 1.24,
            "loop": true,
            "width": 528,
            "height": 552
          },
          {
            "title": "Prancha do golem",
            "description": "Prévia de uma sequência extensa de sprites.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/golem-prancha-sprites.webp",
            "width": 1600,
            "height": 400
          }
        ]
      },
      {
        "id": "pipeline",
        "title": "Sprites 3D pré-renderizados",
        "description": "Estudos de personagens, criaturas e ambiente em pranchas.",
        "items": [
          {
            "title": "Sprite 3D pré-renderizado",
            "description": "Prancha de estudos de personagens, criaturas e elementos naturais.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/sprites-3d-pre-renderizados.webp",
            "width": 660,
            "height": 924
          }
        ]
      }
    ]
  },
  {
    "id": "vegetacao",
    "title": "Vegetação e composição de terreno",
    "description": "Estudos de geometria procedural, árvores e maquetes para construir mundos.",
    "studies": [
      {
        "id": "terreno",
        "title": "Terreno modular",
        "description": "Maquete de um fragmento vegetado.",
        "items": [
          {
            "title": "Fragmento de terreno verde",
            "description": "Maquete modular com caminho, vegetação e pedras.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/terreno-verde.webp",
            "width": 1024,
            "height": 1024
          }
        ]
      },
      {
        "id": "arvores",
        "title": "Árvores do Terrania",
        "description": "Estudos internos entre referências Canvas e Blender 3D.",
        "items": [
          {
            "title": "Árvore: protótipo 3D",
            "description": "Variação de geometria e material em relação ao sprite de referência interno.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/arvore-terrania-prototipo.webp",
            "width": 1140,
            "height": 730
          },
          {
            "title": "Árvore: comparação Canvas / Blender",
            "description": "Estudo interno de formas de vegetação e leitura visual.",
            "kind": "image",
            "src": "/demonstracoes/biblioteca/arvore-terrania-comparacao.webp",
            "width": 1140,
            "height": 730
          }
        ]
      }
    ]
  },
  {
    "id": "gameplay",
    "title": "Integração em jogo",
    "description": "Material de referência de um projeto próprio em execução.",
    "studies": [
      {
        "id": "terrania",
        "title": "Terrania: cavaleiro gigante",
        "description": "Registro visual do ambiente nevado e da movimentação no jogo.",
        "items": [
          {
            "title": "Cavaleiro gigante em Terrania",
            "description": "Trecho de gameplay com cenário nevado, interface e movimentação do personagem.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/terrania-cavaleiro-gigante.mp4",
            "poster": "/demonstracoes/biblioteca/terrania-cavaleiro-gigante-poster.webp",
            "seconds": 16.97,
            "loop": false,
            "width": 960,
            "height": 540
          }
        ]
      }
    ]
  },
  {
    "id": "softvideo",
    "title": "Produção audiovisual",
    "description": "Composição visual, movimento e grafismos produzidos para demonstração da Softdown.",
    "studies": [
      {
        "id": "motion",
        "title": "SoftVideo Motion Lab",
        "description": "Estudo de motion graphics em formato vertical.",
        "items": [
          {
            "title": "SoftVideo Motion Lab",
            "description": "Demonstração de composição, grafismos e animação em movimento.",
            "kind": "video",
            "src": "/demonstracoes/biblioteca/softvideo-motion-lab.mp4",
            "poster": "/demonstracoes/biblioteca/softvideo-motion-lab-poster.webp",
            "seconds": 18.82,
            "loop": false,
            "width": 720,
            "height": 1280
          }
        ]
      }
    ]
  }
];

/** Coleção pública: os estudos antigos e novos compartilham a mesma navegação. */
export interface GalleryCategory extends DemonstrationCategory { cover: string; }
const crabStudy: DemonstrationStudy = {
  "id": "caranguejo-estilizado",
  "title": "Caranguejo estilizado",
  "description": "Personagem procedural em cenário 3D, múltiplos ângulos e saída em sprites para jogos 2D.",
  "items": [
    {
      "title": "Contexto de jogo",
      "description": "Personagem em paisagem estilizada com vegetação, terreno, iluminação e sombras.",
      "kind": "video",
      "src": "/demonstracoes/caranguejo/cena-3d-caranguejo.mp4",
      "poster": "/demonstracoes/caranguejo/cena-3d-caranguejo.png",
      "width": 640,
      "height": 360,
      "seconds": 3,
      "loop": false
    },
    {
      "title": "Visualização multiângulo",
      "description": "Personagem isolado em diferentes orientações para revisar forma e movimento.",
      "kind": "video",
      "src": "/demonstracoes/caranguejo/personagem-multiangulo.mp4",
      "width": 640,
      "height": 640,
      "seconds": 6,
      "loop": false
    },
    {
      "title": "Composição e iluminação",
      "description": "Render da cena para revisar aparência, material e volume.",
      "kind": "image",
      "src": "/demonstracoes/caranguejo/cena-3d-caranguejo.png",
      "width": 640,
      "height": 360
    },
    {
      "title": "Prancha para jogos 2D",
      "description": "Seis quadros em grade 3 × 2 com fundo transparente.",
      "kind": "image",
      "src": "/demonstracoes/caranguejo/prancha-caranguejo.png",
      "width": 960,
      "height": 640
    },
    {
      "title": "Estudo em aproximação",
      "description": "Câmera próxima ao personagem, com diferentes ângulos e enquadramentos.",
      "kind": "video",
      "src": "/demonstracoes/caranguejo/camera-proxima.mp4",
      "poster": "/demonstracoes/caranguejo/camera-proxima.png",
      "width": 640,
      "height": 360,
      "seconds": 3,
      "loop": false
    },
    {
      "title": "Perspectiva próxima",
      "description": "Estudo de composição com vegetação no primeiro plano.",
      "kind": "image",
      "src": "/demonstracoes/caranguejo/camera-proxima.png",
      "width": 640,
      "height": 360
    }
  ]
};
const worldsCategory: GalleryCategory = {
  "id": "mundos",
  "title": "Mundos e cenários 3D",
  "description": "Construção de ambientes de jogo a partir de receitas procedurais, terrenos, estruturas, iluminação e câmeras.",
  "cover": "/demonstracoes/mundos-3d/city-horizon.jpg",
  "studies": [
    {
      "id": "city-horizon",
      "title": "City Horizon — parque litorâneo",
      "description": "Receitas reutilizáveis para atrações, urbanismo e composição costeira.",
      "items": [
        {
          "title": "Parque litorâneo em movimento",
          "description": "Roda-gigante, carrossel, atrações, embarcação e casas procedurais em composição com câmera dinâmica.",
          "kind": "video",
          "src": "/demonstracoes/mundos-3d/city-horizon.mp4",
          "poster": "/demonstracoes/mundos-3d/city-horizon.jpg",
          "width": 720,
          "height": 406,
          "seconds": 13,
          "loop": false
        },
        {
          "title": "Orla, urbanismo e atrações",
          "description": "Estudo refinado de composição para mundos de jogos e maquetes urbanas.",
          "kind": "image",
          "src": "/demonstracoes/mundos-3d/parque-detalhado.jpg",
          "width": 1280,
          "height": 720
        },
        {
          "title": "Receitas reutilizáveis",
          "description": "Composição inicial de atrações e arquitetura modular.",
          "kind": "image",
          "src": "/demonstracoes/mundos-3d/parque-costeiro.jpg",
          "width": 1280,
          "height": 720
        }
      ]
    },
    {
      "id": "ilhas-celestes",
      "title": "Ilhas Celestes",
      "description": "Cena de plataforma com personagem original, obstáculos, ilhas flutuantes e câmera dinâmica.",
      "items": [
        {
          "title": "Personagem e câmera dinâmica",
          "description": "Cena com 311 peças geradas por receitas do CH Blender, montagem e animação complementar no Eevee. Demonstração visual, não teste de jogo interativo.",
          "kind": "video",
          "src": "/demonstracoes/mundos-3d/ilhas-celestes.mp4",
          "poster": "/demonstracoes/mundos-3d/ilhas-celestes.jpg",
          "width": 720,
          "height": 406,
          "seconds": 30,
          "loop": false
        }
      ]
    },
    {
      "id": "vila-porto",
      "title": "Vila e porto",
      "description": "Evolução de cenário procedural: terreno, arquitetura, água e iluminação.",
      "items": [
        {
          "title": "Iluminação refinada",
          "description": "Terreno, ruas, água ondulada, vegetação e barco animado, renderizados no Eevee.",
          "kind": "video",
          "src": "/demonstracoes/mundos-3d/mundo-refinado.mp4",
          "poster": "/demonstracoes/mundos-3d/mundo-refinado.jpg",
          "width": 720,
          "height": 406,
          "seconds": 30,
          "loop": false
        },
        {
          "title": "Da receita ao cenário",
          "description": "Primeiro percurso com terreno, porto, estradas, vegetação e construções.",
          "kind": "video",
          "src": "/demonstracoes/mundos-3d/mundo-procedural.mp4",
          "poster": "/demonstracoes/mundos-3d/mundo-procedural.jpg",
          "width": 640,
          "height": 360,
          "seconds": 30,
          "loop": false
        }
      ]
    }
  ]
};
const categoryById = (id: string): DemonstrationCategory => {
  const category = demonstrationLibrary.find(item => item.id === id);
  if (!category) throw new Error('Unknown demonstration category: ' + id);
  return category;
};
const creatures = categoryById('criaturas');
export const galleryCategories: GalleryCategory[] = [
  worldsCategory,
  {...categoryById('personagens'), cover: '/demonstracoes/biblioteca/golem-quatro-vistas.webp'},
  {...creatures, studies: [crabStudy, ...creatures.studies], cover: '/demonstracoes/caranguejo/cena-3d-caranguejo.png'},
  {...categoryById('vegetacao'), cover: '/demonstracoes/biblioteca/terreno-verde.webp'},
  {...categoryById('gameplay'), cover: '/demonstracoes/biblioteca/terrania-cavaleiro-gigante-poster.webp'},
  {...categoryById('softvideo'), cover: '/demonstracoes/biblioteca/softvideo-motion-lab-poster.webp'}
];
export interface GalleryRouteEntry { path: string; title: string; categoryId: string; studyId?: string; }
export const galleryRouteEntries: GalleryRouteEntry[] = galleryCategories.flatMap(category => [
  {path: 'demonstracoes/' + category.id, title: category.title, categoryId: category.id},
  ...category.studies.map(study => ({
    path: 'demonstracoes/' + category.id + '/' + study.id,
    title: study.title, categoryId: category.id, studyId: study.id
  }))
]);
export const categoryMediaCount = (category: GalleryCategory): number =>
  category.studies.reduce((count, study) => count + study.items.length, 0);
export const studyCover = (study: DemonstrationStudy): string =>
  study.items[0].poster || study.items[0].src;
