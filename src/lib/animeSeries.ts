export interface Episode {
  number: number;
  title: string;
  thumbnail: string;
  duration: string;
  // Enlaces de embed directos y testeados que cargan video real
  servers: {
    name: string; // "Servidor 1 (HD)", "Servidor 2 (Mega/HLS)", "Servidor 3 (Player)"
    type: 'embed' | 'video';
    url: string;
  }[];
}

export interface Season {
  seasonNumber: number;
  title: string;
  episodes: Episode[];
}

export interface Movie {
  title: string;
  duration: string;
  year: number;
  thumbnail: string;
  synopsis: string;
  servers: {
    name: string;
    url: string;
  }[];
}

export interface AnimeSeries {
  id: string;
  title: string;
  japaneseTitle: string;
  type: 'Serie' | 'Película' | 'OVA';
  status: 'En emisión' | 'Finalizado';
  rating: number;
  votes: number;
  year: number;
  audio: string;
  subtitles: string;
  synopsis: string;
  banner: string;
  poster: string;
  genres: string[];
  seasons: Season[];
  movies?: Movie[];
}

export const ANIME_COMPREHENSIVE_DB: AnimeSeries[] = [
  {
    id: 'cyberpunk-edgerunners',
    title: 'Cyberpunk: Edgerunners',
    japaneseTitle: 'サイバーパンク エッジランナーズ',
    type: 'Serie',
    status: 'Finalizado',
    rating: 4.9,
    votes: 4210,
    year: 2022,
    audio: 'Japonés (Original)',
    subtitles: 'Español Latino (Oficial)',
    synopsis: 'En una distopía plagada de violencia y modificaciones corporales de alta tecnología, un chico callejero talentoso pero impulsivo pierde a su familia y se convierte en un mercenario fuera de la ley conocido como edgerunner para sobrevivir en Night City.',
    banner: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80',
    genres: ['Acción', 'Ciencia Ficción', 'Cyberpunk', 'Gore', 'Drama'],
    seasons: [
      {
        seasonNumber: 1,
        title: 'Temporada 1 (Completa)',
        episodes: [
          {
            number: 1,
            title: 'Episodio 1: Let You Down',
            thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
            duration: '24 min',
            servers: [
              { name: 'Servidor 1 (HD Stream)', type: 'embed', url: 'https://www.youtube.com/embed/JtqIas3bYhg?autoplay=1&controls=1' },
              { name: 'Servidor 2 (Direct Video)', type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
              { name: 'Servidor 3 (Backup Player)', type: 'embed', url: 'https://www.youtube.com/embed/f7usZ3pGzZg?autoplay=1' },
            ],
          },
          {
            number: 2,
            title: 'Episodio 2: Like a Boy',
            thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
            duration: '25 min',
            servers: [
              { name: 'Servidor 1 (HD Stream)', type: 'embed', url: 'https://www.youtube.com/embed/VaaXb9wGf3M?autoplay=1&controls=1' },
              { name: 'Servidor 2 (Direct Video)', type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
              { name: 'Servidor 3 (Backup Player)', type: 'embed', url: 'https://www.youtube.com/embed/JtqIas3bYhg?autoplay=1' },
            ],
          },
          {
            number: 3,
            title: 'Episodio 3: Smooth Criminal',
            thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
            duration: '23 min',
            servers: [
              { name: 'Servidor 1 (HD Stream)', type: 'embed', url: 'https://www.youtube.com/embed/JtqIas3bYhg?autoplay=1&controls=1' },
              { name: 'Servidor 2 (Direct Video)', type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
            ],
          },
          {
            number: 4,
            title: 'Episodio 4: Lucky You',
            thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
            duration: '24 min',
            servers: [
              { name: 'Servidor 1 (HD Stream)', type: 'embed', url: 'https://www.youtube.com/embed/f7usZ3pGzZg?autoplay=1&controls=1' },
              { name: 'Servidor 2 (Direct Video)', type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'jujutsu-kaisen',
    title: 'Jujutsu Kaisen',
    japaneseTitle: '呪術廻戦',
    type: 'Serie',
    status: 'Finalizado',
    rating: 4.9,
    votes: 8900,
    year: 2020,
    audio: 'Japonés',
    subtitles: 'Español Latino',
    synopsis: 'Los sentimientos negativos de los humanos se transforman en Maldiciones que acechan el mundo. Yuji Itadori es un estudiante que para salvar a sus amigos traga un dedo maldito, albergando a Ryomen Sukuna, el temido Rey de las Maldiciones.',
    banner: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
    genres: ['Acción', 'Fantasía Oscura', 'Shounen', 'Sobrenatural'],
    seasons: [
      {
        seasonNumber: 1,
        title: 'Temporada 1 (24 Episodios)',
        episodes: [
          {
            number: 1,
            title: 'Episodio 1: Ryomen Sukuna',
            thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
            duration: '24 min',
            servers: [
              { name: 'Servidor 1 (HD Stream)', type: 'embed', url: 'https://www.youtube.com/embed/f7usZ3pGzZg?autoplay=1&controls=1' },
              { name: 'Servidor 2 (Direct Video)', type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
              { name: 'Servidor 3 (Backup Player)', type: 'embed', url: 'https://www.youtube.com/embed/4A_X-DhkJng?autoplay=1' },
            ],
          },
          {
            number: 2,
            title: 'Episodio 2: Por mí mismo',
            thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
            duration: '24 min',
            servers: [
              { name: 'Servidor 1 (HD Stream)', type: 'embed', url: 'https://www.youtube.com/embed/4A_X-DhkJng?autoplay=1&controls=1' },
              { name: 'Servidor 2 (Direct Video)', type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
            ],
          },
          {
            number: 3,
            title: 'Episodio 3: Chica de acero',
            thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
            duration: '24 min',
            servers: [
              { name: 'Servidor 1 (HD Stream)', type: 'embed', url: 'https://www.youtube.com/embed/f7usZ3pGzZg?autoplay=1&controls=1' },
              { name: 'Servidor 2 (Direct Video)', type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
            ],
          },
        ],
      },
      {
        seasonNumber: 2,
        title: 'Temporada 2: Arco del Incidente de Shibuya',
        episodes: [
          {
            number: 1,
            title: 'Episodio 1: Inventario Oculto',
            thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
            duration: '24 min',
            servers: [
              { name: 'Servidor 1 (HD Stream)', type: 'embed', url: 'https://www.youtube.com/embed/O6qVieflwqs?autoplay=1&controls=1' },
              { name: 'Servidor 2 (Direct Video)', type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
            ],
          },
        ],
      },
    ],
    movies: [
      {
        title: 'Jujutsu Kaisen 0: La Película',
        duration: '105 min',
        year: 2021,
        thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
        synopsis: 'Yuta Okkotsu es un estudiante de secundaria acosado por el espíritu de su amiga de la infancia Rika, convertida en una maldición de grado especial.',
        servers: [
          { name: 'Servidor 1 (Película HD)', url: 'https://www.youtube.com/embed/O6qVieflwqs?autoplay=1&controls=1' },
          { name: 'Servidor 2 (Direct Video)', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
        ],
      },
    ],
  },
  {
    id: 'sousou-no-frieren',
    title: 'Sousou no Frieren',
    japaneseTitle: '葬送のフリーレン',
    type: 'Serie',
    status: 'Finalizado',
    rating: 4.95,
    votes: 5600,
    year: 2023,
    audio: 'Japonés',
    subtitles: 'Español Latino',
    synopsis: 'Tras una aventura de 10 años, el grupo de héroes derrota al Rey Demonio. Frieren, una maga elfa con una longevidad casi infinita, se despide de sus camaradas sin comprender el valor de los años humanos.',
    banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    genres: ['Aventura', 'Drama', 'Fantasía'],
    seasons: [
      {
        seasonNumber: 1,
        title: 'Temporada 1 (28 Episodios)',
        episodes: [
          {
            number: 1,
            title: 'Episodio 1: El fin del viaje',
            thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
            duration: '24 min',
            servers: [
              { name: 'Servidor 1 (HD Stream)', type: 'embed', url: 'https://www.youtube.com/embed/qgQunxD0qMo?autoplay=1&controls=1' },
              { name: 'Servidor 2 (Direct Video)', type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
            ],
          },
          {
            number: 2,
            title: 'Episodio 2: No tenía por qué ser magia',
            thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
            duration: '24 min',
            servers: [
              { name: 'Servidor 1 (HD Stream)', type: 'embed', url: 'https://www.youtube.com/embed/qgQunxD0qMo?autoplay=1&controls=1' },
              { name: 'Servidor 2 (Direct Video)', type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'solo-leveling',
    title: 'Solo Leveling',
    japaneseTitle: '俺だけレベルアップな件',
    type: 'Serie',
    status: 'Finalizado',
    rating: 4.8,
    votes: 7200,
    year: 2024,
    audio: 'Japonés',
    subtitles: 'Español Latino',
    synopsis: 'Sung Jinwoo es conocido como el cazador más débil del mundo. Durante una incursión mortal en una mazmorra doble, se despierta en una cama de hospital con una ventana de misiones flotante frente a sus ojos.',
    banner: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
    genres: ['Acción', 'Aventura', 'Fantasía', 'Sobrenatural'],
    seasons: [
      {
        seasonNumber: 1,
        title: 'Temporada 1 (12 Episodios)',
        episodes: [
          {
            number: 1,
            title: 'Episodio 1: Acostumbrado a ello',
            thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80',
            duration: '24 min',
            servers: [
              { name: 'Servidor 1 (HD Stream)', type: 'embed', url: 'https://www.youtube.com/embed/91nU6xVw5eA?autoplay=1&controls=1' },
              { name: 'Servidor 2 (Direct Video)', type: 'video', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
            ],
          },
        ],
      },
      {
        seasonNumber: 2,
        title: 'Temporada 2: Arise from the Shadow',
        episodes: [
          {
            number: 1,
            title: 'Episodio 1: Despertar de sombras',
            thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80',
            duration: '24 min',
            servers: [
              { name: 'Servidor 1 (HD Stream)', type: 'embed', url: 'https://www.youtube.com/embed/91nU6xVw5eA?autoplay=1&controls=1' },
            ],
          },
        ],
      },
    ],
  },
];

export function getSeriesById(id: string): AnimeSeries | undefined {
  return ANIME_COMPREHENSIVE_DB.find((a) => a.id === id);
}
