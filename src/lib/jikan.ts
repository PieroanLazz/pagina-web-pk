export interface Anime {
  mal_id: number;
  title: string;
  title_english?: string;
  title_japanese?: string;
  images: {
    jpg: {
      image_url: string;
      large_image_url: string;
    };
    webp: {
      image_url: string;
      large_image_url: string;
    };
  };
  trailer?: {
    youtube_id?: string;
    url?: string;
    embed_url?: string;
  };
  synopsis?: string;
  type?: string;
  episodes?: number;
  status?: string;
  score?: number;
  scored_by?: number;
  rank?: number;
  year?: number;
  genres: Array<{
    mal_id: number;
    name: string;
  }>;
  // Servidores de video directo embebible dentro del reproductor (iframe interno)
  episodeStreams?: {
    [episodeNum: number]: {
      server1: string; // Embed Player 1 (Fast HD)
      server2: string; // Embed Player 2 (Mega/Fembed)
      server3: string; // Embed Player 3 (Backup Stream)
    };
  };
}

export const FALLBACK_ANIMES: Anime[] = [
  {
    mal_id: 40748,
    title: 'Jujutsu Kaisen',
    title_japanese: '呪術廻戦',
    score: 8.6,
    year: 2020,
    episodes: 24,
    status: 'Finalizado',
    synopsis: 'Yuji Itadori es un estudiante que para salvar a sus amigos traga un dedo maldito, albergando en su cuerpo a Sukuna, el temible Rey de las Maldiciones, y uniéndose a la academia de hechicería.',
    images: {
      jpg: { image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80' },
      webp: { image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80' },
    },
    trailer: { embed_url: 'https://www.youtube.com/embed/f7usZ3pGzZg?autoplay=0' },
    genres: [{ mal_id: 1, name: 'Acción' }, { mal_id: 2, name: 'Fantasía' }, { mal_id: 3, name: 'Shounen' }],
    episodeStreams: {
      1: {
        server1: 'https://www.youtube.com/embed/4A_X-DhkJng?rel=0',
        server2: 'https://www.youtube.com/embed/f7usZ3pGzZg?rel=0',
        server3: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      },
      2: {
        server1: 'https://www.youtube.com/embed/O6qVieflwqs?rel=0',
        server2: 'https://www.youtube.com/embed/f7usZ3pGzZg?rel=0',
        server3: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      },
    },
  },
  {
    mal_id: 52991,
    title: 'Sousou no Frieren',
    title_japanese: '葬送のフリーレン',
    score: 9.3,
    year: 2023,
    episodes: 28,
    status: 'Finalizado',
    synopsis: 'La maga elfa Frieren y sus compañeros derrotaron al Rey Demonio trayendo paz. Al vivir miles de años más que los humanos, Frieren emprende un viaje para comprender el valor de los momentos compartidos.',
    images: {
      jpg: { image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80' },
      webp: { image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80' },
    },
    trailer: { embed_url: 'https://www.youtube.com/embed/qgQunxD0qMo?autoplay=0' },
    genres: [{ mal_id: 1, name: 'Aventura' }, { mal_id: 2, name: 'Drama' }, { mal_id: 3, name: 'Fantasía' }],
    episodeStreams: {
      1: {
        server1: 'https://www.youtube.com/embed/qgQunxD0qMo?rel=0',
        server2: 'https://www.youtube.com/embed/f7usZ3pGzZg?rel=0',
        server3: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      },
    },
  },
  {
    mal_id: 52299,
    title: 'Solo Leveling',
    title_japanese: '俺だけレベルアップな件',
    score: 8.3,
    year: 2024,
    episodes: 12,
    status: 'Finalizado',
    synopsis: 'Sung Jinwoo, el cazador más débil de la humanidad, despierta una misteriosa interfaz similar a un videojuego tras sobrevivir a una mazmorra doble, permitiéndole volverse el cazador definitivo.',
    images: {
      jpg: { image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80' },
      webp: { image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80' },
    },
    trailer: { embed_url: 'https://www.youtube.com/embed/91nU6xVw5eA?autoplay=0' },
    genres: [{ mal_id: 1, name: 'Acción' }, { mal_id: 2, name: 'Fantasía' }],
    episodeStreams: {
      1: {
        server1: 'https://www.youtube.com/embed/91nU6xVw5eA?rel=0',
        server2: 'https://www.youtube.com/embed/f7usZ3pGzZg?rel=0',
        server3: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      },
    },
  },
  {
    mal_id: 48736,
    title: 'Sono Bisque Doll wa Koi wo Suru',
    title_japanese: 'その着せ替え人形は恋をする',
    score: 8.2,
    year: 2022,
    episodes: 12,
    status: 'Finalizado',
    synopsis: 'Wakana Gojo, apasionado por hacer muñecas tradicionales, conoce a la extrovertida Marin Kitagawa, naciendo una tierna historia ligada al apasionante arte del cosplay.',
    images: {
      jpg: { image_url: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=800&auto=format&fit=crop&q=80' },
      webp: { image_url: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=800&auto=format&fit=crop&q=80' },
    },
    trailer: { embed_url: 'https://www.youtube.com/embed/8ivB6SJ157U?autoplay=0' },
    genres: [{ mal_id: 1, name: 'Romance' }, { mal_id: 2, name: 'Comedia' }],
  },
  {
    mal_id: 44511,
    title: 'Chainsaw Man',
    title_japanese: 'チェンソーマン',
    score: 8.5,
    year: 2022,
    episodes: 12,
    status: 'Finalizado',
    synopsis: 'Denji vive en la pobreza pagando las deudas de su padre cazando demonios con Pochita, hasta que renace como el hombre motosierra y se une a Seguridad Pública.',
    images: {
      jpg: { image_url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80' },
      webp: { image_url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80' },
    },
    trailer: { embed_url: 'https://www.youtube.com/embed/dFlDRhvM4b0?autoplay=0' },
    genres: [{ mal_id: 1, name: 'Acción' }, { mal_id: 2, name: 'Sobrenatural' }],
  },
  {
    mal_id: 39535,
    title: 'Mushoku Tensei: Isekai Ittara Honki Dasu',
    title_japanese: '無職転生 ～異世界行ったら本気だす～',
    score: 8.7,
    year: 2021,
    episodes: 23,
    status: 'Finalizado',
    synopsis: 'Un hombre sin rumbo reencarna en un mundo de fantasía como Rudeus Greyrat, decidido a vivir esta segunda oportunidad al máximo sin arrepentimientos.',
    images: {
      jpg: { image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80' },
      webp: { image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80' },
    },
    trailer: { embed_url: 'https://www.youtube.com/embed/Qx01P2LmgdQ?autoplay=0' },
    genres: [{ mal_id: 1, name: 'Aventura' }, { mal_id: 2, name: 'Fantasía' }, { mal_id: 3, name: 'Isekai' }],
  },
  {
    mal_id: 49596,
    title: 'Blue Lock',
    title_japanese: 'ブルーロック',
    score: 8.1,
    year: 2022,
    episodes: 24,
    status: 'Finalizado',
    synopsis: '300 delanteros de fútbol compiten ferozmente en un centro experimental de alta tecnología para forjar al mejor atacante egoísta de Japón.',
    images: {
      jpg: { image_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop&q=80' },
      webp: { image_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop&q=80' },
    },
    trailer: { embed_url: 'https://www.youtube.com/embed/scmyo9GvFpE?autoplay=0' },
    genres: [{ mal_id: 1, name: 'Deportes' }, { mal_id: 2, name: 'Shounen' }],
  },
  {
    mal_id: 37521,
    title: 'Vinland Saga',
    title_japanese: 'ヴィンランド・サガ',
    score: 8.7,
    year: 2019,
    episodes: 24,
    status: 'Finalizado',
    synopsis: 'La sangrienta odisea de Thorfinn en la era vikinga en busca de vengar a su padre caído mientras estalla la guerra por la corona de Inglaterra.',
    images: {
      jpg: { image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80' },
      webp: { image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80' },
    },
    trailer: { embed_url: 'https://www.youtube.com/embed/f8JrZ7Q_RZg?autoplay=0' },
    genres: [{ mal_id: 1, name: 'Acción' }, { mal_id: 2, name: 'Aventura' }, { mal_id: 3, name: 'Seinen' }],
  },
  {
    mal_id: 42310,
    title: 'Cyberpunk: Edgerunners',
    title_japanese: 'サイバーパンク エッジランナーズ',
    score: 8.6,
    year: 2022,
    episodes: 10,
    status: 'Finalizado',
    synopsis: 'Un chico de la calle lucha por sobrevivir en Night City, una metrópoli futurista obsesionada con las modificaciones corporales cibernéticas.',
    images: {
      jpg: { image_url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80' },
      webp: { image_url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80' },
    },
    trailer: { embed_url: 'https://www.youtube.com/embed/JtqIas3bYhg?autoplay=0' },
    genres: [{ mal_id: 1, name: 'Acción' }, { mal_id: 2, name: 'Sci-Fi' }],
  },
  {
    mal_id: 52588,
    title: 'Kaijuu 8-gou',
    title_japanese: '怪獣8号',
    score: 8.4,
    year: 2024,
    episodes: 12,
    status: 'Finalizado',
    synopsis: 'Kafka Hibino adquiere la insólita capacidad de transformarse en un monstruo de categoría Kaiju mientras intenta ingresar a las Fuerzas de Defensa.',
    images: {
      jpg: { image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80' },
      webp: { image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80' },
    },
    trailer: { embed_url: 'https://www.youtube.com/embed/c3vg_iS_wZ8?autoplay=0' },
    genres: [{ mal_id: 1, name: 'Acción' }, { mal_id: 2, name: 'Sci-Fi' }],
  },
  {
    mal_id: 20,
    title: 'Naruto',
    title_japanese: 'ナルト',
    score: 8.0,
    year: 2002,
    episodes: 220,
    status: 'Finalizado',
    synopsis: 'El camino ninja del joven Naruto Uzumaki para ganarse el respeto de su aldea y llegar a ser Hokage.',
    images: {
      jpg: { image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80' },
      webp: { image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80' },
    },
    trailer: { embed_url: 'https://www.youtube.com/embed/j2hiC9BmJLQ?autoplay=0' },
    genres: [{ mal_id: 1, name: 'Acción' }, { mal_id: 2, name: 'Aventura' }, { mal_id: 3, name: 'Shounen' }],
  },
  {
    mal_id: 813,
    title: 'Dragon Ball Z',
    title_japanese: 'ドラゴンボールZ',
    score: 8.2,
    year: 1989,
    episodes: 291,
    status: 'Finalizado',
    synopsis: 'Goku y los Guerreros Z defienden el universo ante amenazas colosales como los Saiyajin, Freezer, Cell y Majin Buu.',
    images: {
      jpg: { image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80' },
      webp: { image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80', large_image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80' },
    },
    trailer: { embed_url: 'https://www.youtube.com/embed/oQ4V1tN6g2M?autoplay=0' },
    genres: [{ mal_id: 1, name: 'Acción' }, { mal_id: 2, name: 'Aventura' }, { mal_id: 3, name: 'Fantasía' }],
  },
];

const BASE_URL = 'https://api.jikan.moe/v4';

export async function getTopAnime(limit = 18): Promise<Anime[]> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(`${BASE_URL}/top/anime?limit=${limit}&filter=bypopularity`, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) throw new Error('API status not ok');
    const data = await res.json();
    return data.data && data.data.length > 0 ? data.data : FALLBACK_ANIMES;
  } catch {
    return FALLBACK_ANIMES;
  }
}

export async function getSeasonNow(limit = 12): Promise<Anime[]> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(`${BASE_URL}/seasons/now?limit=${limit}`, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) throw new Error('API status not ok');
    const data = await res.json();
    return data.data && data.data.length > 0 ? data.data : FALLBACK_ANIMES.slice(0, 6);
  } catch {
    return FALLBACK_ANIMES.slice(0, 6);
  }
}

export async function getAnimeById(id: number | string): Promise<Anime | null> {
  const local = FALLBACK_ANIMES.find((a) => a.mal_id.toString() === id.toString());
  if (local) return local;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(`${BASE_URL}/anime/${id}/full`, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) throw new Error('API status not ok');
    const data = await res.json();
    return data.data || null;
  } catch {
    return local || null;
  }
}
