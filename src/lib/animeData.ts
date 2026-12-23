export interface AnimeEpisode {
  number: number;
  title: string;
  thumbnail: string;
  date: string;
  servers: {
    name: string; // "Opción 1", "Mega", "Fembed", "YourUpload", "StreamTape"
    embedUrl: string;
  }[];
}

export interface DetailedAnime {
  id: string;
  title: string;
  japaneseTitle?: string;
  synopsis: string;
  banner: string;
  poster: string;
  status: 'Finalizado' | 'En emisión';
  type: 'TV' | 'OVA' | 'Película';
  year: number;
  rating: number;
  votes: number;
  audio: string;
  subtitles: string;
  genres: string[];
  episodes: AnimeEpisode[];
}

export const ANIME_DATABASE: DetailedAnime[] = [
  {
    id: 'cyberpunk-edgerunners',
    title: 'Cyberpunk: Edgerunners',
    japaneseTitle: 'サイバーパンク エッジランナーズ',
    synopsis: 'En una distopía plagada de corrupción e implantes cibernéticos, un joven talentoso pero impulsivo de la calle llamado David Martinez pierde a su madre y se ve obligado a convertirse en un forajido mercenario conocido como edgerunner para sobrevivir en Night City.',
    banner: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80',
    status: 'Finalizado',
    type: 'TV',
    year: 2022,
    rating: 4.8,
    votes: 1420,
    audio: 'Japonés',
    subtitles: 'Español Latino, Castellano',
    genres: ['Acción', 'Ciencia Ficción', 'Cyberpunk', 'Gore'],
    episodes: Array.from({ length: 10 }, (_, i) => ({
      number: i + 1,
      title: `Cyberpunk: Edgerunners Episodio ${i + 1}`,
      thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
      date: '2022',
      servers: [
        { name: 'Opción 1 (Mega HD)', embedUrl: 'https://www.youtube.com/embed/JtqIas3bYhg?rel=0' },
        { name: 'Opción 2 (Fembed)', embedUrl: 'https://www.youtube.com/embed/VaaXb9wGf3M?rel=0' },
        { name: 'Opción 3 (YourUpload)', embedUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
      ],
    })),
  },
  {
    id: 'jujutsu-kaisen',
    title: 'Jujutsu Kaisen',
    japaneseTitle: '呪術廻戦',
    synopsis: 'Dificultades, arrepentimiento, vergüenza: los sentimientos negativos de los humanos se convierten en Maldiciones que acechan en nuestra vida diaria. Yuji Itadori es un estudiante de secundaria con una inmensa fuerza física que traga un dedo maldito para salvar a un compañero, despertando al legendario Ryomen Sukuna.',
    banner: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
    status: 'Finalizado',
    type: 'TV',
    year: 2020,
    rating: 4.9,
    votes: 3820,
    audio: 'Japonés',
    subtitles: 'Español Latino',
    genres: ['Acción', 'Fantasía Oscura', 'Shounen', 'Sobrenatural'],
    episodes: Array.from({ length: 24 }, (_, i) => ({
      number: i + 1,
      title: `Jujutsu Kaisen Episodio ${i + 1}`,
      thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
      date: '2020',
      servers: [
        { name: 'Opción 1 (Mega HD)', embedUrl: 'https://www.youtube.com/embed/f7usZ3pGzZg?rel=0' },
        { name: 'Opción 2 (Fembed)', embedUrl: 'https://www.youtube.com/embed/4A_X-DhkJng?rel=0' },
        { name: 'Opción 3 (StreamTape)', embedUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
      ],
    })),
  },
  {
    id: 'sousou-no-frieren',
    title: 'Sousou no Frieren',
    japaneseTitle: '葬送のフリーレン',
    synopsis: 'El Rey Demonio ha sido derrotado y el grupo de héroes victorioso regresa a casa antes de disolverse. Los cuatro (la maga Frieren, el héroe Himmel, el sacerdote Heiter y el guerrero Eisen) recuerdan su viaje de una década mientras se despiden. Pero el paso del tiempo es diferente para los elfos.',
    banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    status: 'Finalizado',
    type: 'TV',
    year: 2023,
    rating: 4.9,
    votes: 2910,
    audio: 'Japonés',
    subtitles: 'Español Latino',
    genres: ['Aventura', 'Drama', 'Fantasía'],
    episodes: Array.from({ length: 28 }, (_, i) => ({
      number: i + 1,
      title: `Sousou no Frieren Episodio ${i + 1}`,
      thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
      date: '2023',
      servers: [
        { name: 'Opción 1 (Mega HD)', embedUrl: 'https://www.youtube.com/embed/qgQunxD0qMo?rel=0' },
        { name: 'Opción 2 (Fembed)', embedUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
        { name: 'Opción 3 (YourUpload)', embedUrl: 'https://www.youtube.com/embed/f7usZ3pGzZg?rel=0' },
      ],
    })),
  },
  {
    id: 'solo-leveling',
    title: 'Solo Leveling',
    japaneseTitle: '俺だけレベルアップな件',
    synopsis: 'Hace más de una década surgió misteriosamente un portal que conectaba este mundo con otra dimensión. Sung Jinwoo, conocido como el cazador más débil, se encuentra cara a cara con la muerte en una mazmorra oculta y adquiere el poder de subir de nivel sin límites.',
    banner: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
    status: 'Finalizado',
    type: 'TV',
    year: 2024,
    rating: 4.7,
    votes: 4100,
    audio: 'Japonés',
    subtitles: 'Español Latino, Castellano',
    genres: ['Acción', 'Aventura', 'Fantasía'],
    episodes: Array.from({ length: 12 }, (_, i) => ({
      number: i + 1,
      title: `Solo Leveling Episodio ${i + 1}`,
      thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80',
      date: '2024',
      servers: [
        { name: 'Opción 1 (Mega HD)', embedUrl: 'https://www.youtube.com/embed/91nU6xVw5eA?rel=0' },
        { name: 'Opción 2 (Fembed)', embedUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
        { name: 'Opción 3 (YourUpload)', embedUrl: 'https://www.youtube.com/embed/f7usZ3pGzZg?rel=0' },
      ],
    })),
  },
  {
    id: 'chainsaw-man',
    title: 'Chainsaw Man',
    japaneseTitle: 'チェンソーマン',
    synopsis: 'Denji es un adolescente que vive con un demonio motosierra llamado Pochita. Debido a las deudas que dejó su padre, lleva una vida en la miseria cazando demonios hasta que es traicionado y asesinado. En su lecho de muerte, Pochita hace un pacto con él, reviviéndolo como el Hombre Motosierra.',
    banner: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80',
    status: 'Finalizado',
    type: 'TV',
    year: 2022,
    rating: 4.8,
    votes: 3200,
    audio: 'Japonés',
    subtitles: 'Español Latino',
    genres: ['Acción', 'Gore', 'Sobrenatural'],
    episodes: Array.from({ length: 12 }, (_, i) => ({
      number: i + 1,
      title: `Chainsaw Man Episodio ${i + 1}`,
      thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
      date: '2022',
      servers: [
        { name: 'Opción 1 (Mega HD)', embedUrl: 'https://www.youtube.com/embed/dFlDRhvM4b0?rel=0' },
        { name: 'Opción 2 (Fembed)', embedUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
        { name: 'Opción 3 (YourUpload)', embedUrl: 'https://www.youtube.com/embed/f7usZ3pGzZg?rel=0' },
      ],
    })),
  },
];

export function getAnimeBySlug(slug: string): DetailedAnime | undefined {
  return ANIME_DATABASE.find((a) => a.id === slug);
}
