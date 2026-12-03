// Textos das cartinhas. Para editar, basta alterar title/content abaixo
// (ou acrescentar novas cartas ao array). O `id` deve ser único e não mudar.
// Use "\n\n" para separar parágrafos.

export type CategoriaId = 'saudade' | 'diaDificil' | 'carinho' | 'conquista' | 'especial';

export type Cartinha = {
  id: string;
  title: string;
  categoria: CategoriaId;
  content: string;
};

export const ASSINATURA = 'Com carinho, Pedro ♡';

export const CATEGORIAS: { id: CategoriaId; title: string }[] = [
  { id: 'saudade', title: 'Quando sentir saudade' },
  { id: 'diaDificil', title: 'Quando tiver um dia difícil' },
  { id: 'carinho', title: 'Quando precisar de carinho' },
  { id: 'conquista', title: 'Quando conquistar algo' },
  { id: 'especial', title: 'Para momentos especiais' },
];

export const CARTINHAS: Cartinha[] = [
  {
    id: 'saudade-1',
    title: 'Pertinho, de outro jeito',
    categoria: 'saudade',
    content:
      'Se a saudade apertou, respira fundo e fecha os olhos por um instante.\n\nMesmo quando estamos longe, meu carinho continua pertinho de você. Estou pensando em você, e isso já deixa o meu dia mais bonito.',
  },
  {
    id: 'saudade-2',
    title: 'Um abraço pelo pensamento',
    categoria: 'saudade',
    content:
      'Saudade é o jeito do coração dizer que gosta muito.\n\nEntão aqui vai um abraço bem apertado, enviado com todo o meu carinho. Até a gente se ver de novo, guarde este abraço com você.',
  },
  {
    id: 'dificil-1',
    title: 'Você não está sozinha',
    categoria: 'diaDificil',
    content:
      'Hoje foi pesado, eu sei. Você não precisa dar conta de tudo agora.\n\nRespire, descanse e vá no seu tempo. Eu estou do seu lado, torcendo por você em cada passo, grande ou pequeno.',
  },
  {
    id: 'dificil-2',
    title: 'Um dia de cada vez',
    categoria: 'diaDificil',
    content:
      'Nem todo dia é leve, e tudo bem.\n\nSe hoje foi difícil, você já fez o suficiente só por continuar. Amanhã é um novo dia, e eu estou aqui para o que você precisar.',
  },
  {
    id: 'carinho-1',
    title: 'Um colinho em palavras',
    categoria: 'carinho',
    content:
      'Se você está precisando de carinho, vem cá.\n\nImagine um abraço demorado, daqueles que fazem o mundo ficar quieto por um tempinho. Você merece todo o cuidado do mundo.',
  },
  {
    id: 'carinho-2',
    title: 'Você é muito querida',
    categoria: 'carinho',
    content:
      'Só passando para lembrar que você é muito querida.\n\nO seu jeito, o seu sorriso e a sua companhia fazem bem para mim. Espero que você sinta esse carinho agora.',
  },
  {
    id: 'conquista-1',
    title: 'Que orgulho de você!',
    categoria: 'conquista',
    content:
      'Parabéns pela sua conquista! Eu fico muito feliz e orgulhoso de você.\n\nTodo o seu esforço e dedicação merecem ser celebrados. Aproveite este momento, você merece cada pedacinho dele.',
  },
  {
    id: 'conquista-2',
    title: 'Vamos comemorar',
    categoria: 'conquista',
    content:
      'Hoje é dia de celebrar, mesmo que seja uma vitória pequena.\n\nCada passo seu importa e me inspira. Estou torcendo por você sempre, e adorei saber dessa conquista.',
  },
  {
    id: 'especial-1',
    title: 'Para guardar com carinho',
    categoria: 'especial',
    content:
      'Alguns momentos pedem palavras especiais.\n\nQuero que você saiba que é muito importante para mim, e que sou grato por caminhar ao seu lado. Que este momento seja leve, bonito e cheio de carinho.',
  },
  {
    id: 'especial-2',
    title: 'Hoje é seu dia',
    categoria: 'especial',
    content:
      'Hoje é um dia para sorrir e se sentir amada.\n\nQue não falte carinho, nem leveza, nem motivos para agradecer. Tenho muito carinho por você, agora e sempre.',
  },
];
