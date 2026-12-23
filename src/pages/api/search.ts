/**
 * API de Búsqueda Avanzada con Cache
 * Cache en memoria + localStorage fallback
 * Filtros: query, género, año, estado, tipo, score mínimo, orden
 */

import type { APIRoute } from 'astro';

const BASE_URL = 'https://api.jikan.moe/v4';

// Cache en memoria (5 min TTL)
const memoryCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutos

function getCacheKey(params: Record<string, any>): string {
  return JSON.stringify(params);
}

function getFromCache(key: string) {
  const cached = memoryCache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }
  memoryCache.delete(key);
  return null;
}

function setCache(key: string, data: any) {
  memoryCache.set(key, { data, timestamp: Date.now() });
}

// Mapeo de géneros a IDs de Jikan
const GENRE_MAP: Record<string, number> = {
  action: 1, adventure: 2, cars: 3, comedy: 4, dementia: 5,
  demons: 6, mystery: 7, drama: 8, ecchi: 9, fantasy: 10,
  game: 11, hentai: 12, historical: 13, horror: 14, kids: 15,
  magic: 16, martialarts: 17, mecha: 18, music: 19, parody: 20,
  samurai: 21, romance: 22, school: 23, scifi: 24, shoujo: 25,
  shoujoai: 26, shounen: 27, shounenai: 28, space: 29, sports: 30,
  superpower: 31, vampire: 32, Yaoi: 33, yuri: 34,
  // Aliases en español
  accion: 1, aventura: 2, comedia: 4, drama: 8, fantasia: 10,
  terror: 14, magia: 16, mecha: 18, musica: 19, romance: 22,
  escuela: 23, scifi: 24, scifi: 24, deportes: 30, sobrenatural: 31,
  isekai: 10, // fantasy
  sliceoflife: 23, // school
  psychological: 7, // mystery
  thriller: 7, // mystery
};

export const GET: APIRoute = async ({ url }) => {
  const startTime = Date.now();
  
  try {
    // Parámetros de búsqueda
    const q = url.searchParams.get('q') || '';
    const genre = url.searchParams.get('genre') || '';
    const year = url.searchParams.get('year') || '';
    const status = url.searchParams.get('status') || ''; // airing, complete, upcoming
    const type = url.searchParams.get('type') || ''; // tv, movie, ova, special, ona, music
    const minScore = url.searchParams.get('min_score') || '';
    const order = url.searchParams.get('order') || 'popularity'; // popularity, score, year, episodes
    const sort = url.searchParams.get('sort') || 'desc'; // asc, desc
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = Math.min(parseInt(url.searchParams.get('limit') || '24'), 50);
    const sfw = url.searchParams.get('sfw') !== 'false';

    // Construir URL de Jikan
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (genre && GENRE_MAP[genre.toLowerCase()]) {
      params.set('genres', GENRE_MAP[genre.toLowerCase()].toString());
    }
    if (year) params.set('start_date', `${year}-01-01`);
    if (status) params.set('status', status);
    if (type) params.set('type', type);
    if (minScore) params.set('min_score', minScore);
    params.set('order_by', order);
    params.set('sort', sort);
    params.set('page', page.toString());
    params.set('limit', limit.toString());
    params.set('sfw', sfw.toString());

    const cacheKey = getCacheKey({ q, genre, year, status, type, minScore, order, sort, page, limit, sfw });
    
    // Verificar cache
    const cached = getFromCache(cacheKey);
    if (cached) {
      return new Response(JSON.stringify({
        ...cached,
        cached: true,
        responseTime: Date.now() - startTime,
      }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'public, max-age=300, stale-while-revalidate=600',
          'X-Cache': 'HIT',
        },
      });
    }

    // Fetch de Jikan con timeout
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    
    const response = await fetch(`${BASE_URL}/anime?${params}`, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'THE-ANIME-PIONEER/1.0',
      },
    });
    
    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`Jikan API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Enriquecer datos
    const enrichedData = {
      ...data,
      data: data.data?.map((anime: any) => ({
        ...anime,
        // Normalizar imagen
        poster: anime.images?.webp?.image_url || anime.images?.jpg?.image_url,
        banner: anime.images?.webp?.large_image_url || anime.images?.jpg?.large_image_url,
        // Géneros simplificados
        genres: anime.genres?.map((g: any) => g.name) || [],
        themes: anime.themes?.map((t: any) => t.name) || [],
        demographics: anime.demographics?.map((d: any) => d.name) || [],
        // Score formateado
        scoreDisplay: anime.score ? Number(anime.score).toFixed(1) : 'N/A',
        // Estado legible
        statusLabel: anime.status === 'Currently Airing' ? 'En Emisión' 
          : anime.status === 'Finished Airing' ? 'Finalizado'
          : anime.status === 'Not yet aired' ? 'Próximamente'
          : anime.status,
      })) || [],
      // Metadatos de paginación
      pagination: {
        current_page: data.pagination?.current_page || page,
        last_page: data.pagination?.last_visible_page || 1,
        per_page: data.pagination?.per_page || limit,
        total: data.pagination?.items?.total || 0,
      },
      cached: false,
      responseTime: Date.now() - startTime,
    };

    // Guardar en cache
    setCache(cacheKey, enrichedData);

    return new Response(JSON.stringify(enrichedData), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=300, stale-while-revalidate=600',
        'X-Cache': 'MISS',
      },
    });

  } catch (error) {
    console.error('[API Search] Error:', error);
    
    // Fallback a datos locales
    const fallback = getFallbackData(q, genre);
    
    return new Response(JSON.stringify({
      data: fallback,
      pagination: { current_page: 1, last_page: 1, per_page: fallback.length, total: fallback.length },
      cached: false,
      fallback: true,
      error: error instanceof Error ? error.message : 'Unknown error',
      responseTime: Date.now() - startTime,
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=60',
      },
    });
  }
};

// Fallback local con datos de muestra
function getFallbackData(query: string, genre: string) {
  const FALLBACK_ANIMES = [
    { mal_id: 40748, title: 'Jujutsu Kaisen', title_japanese: '呪術廻戦', score: 8.6, year: 2020, episodes: 24, status: 'Finished Airing', type: 'TV', synopsis: 'Yuji Itadori traga un dedo maldito...', images: { webp: { image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300', large_image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800' } }, genres: [{name:'Action'},{name:'Fantasy'},{name:'Supernatural'}], themes: [], demographics: [{name:'Shounen'}] },
    { mal_id: 52991, title: 'Sousou no Frieren', title_japanese: '葬送のフリーレン', score: 9.3, year: 2023, episodes: 28, status: 'Finished Airing', type: 'TV', synopsis: 'La maga elfa Frieren...', images: { webp: { image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300', large_image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800' } }, genres: [{name:'Adventure'},{name:'Drama'},{name:'Fantasy'}], themes: [], demographics: [] },
    { mal_id: 52299, title: 'Solo Leveling', title_japanese: '俺だけレベルアップな件', score: 8.3, year: 2024, episodes: 12, status: 'Finished Airing', type: 'TV', synopsis: 'Sung Jinwoo despierta un sistema...', images: { webp: { image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300', large_image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800' } }, genres: [{name:'Action'},{name:'Fantasy'}], themes: [], demographics: [{name:'Shounen'}] },
    { mal_id: 48736, title: 'Spy x Family', title_japanese: 'SPY×FAMILY', score: 8.4, year: 2022, episodes: 25, status: 'Finished Airing', type: 'TV', synopsis: 'Un espía debe formar una familia falsa...', images: { webp: { image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300', large_image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800' } }, genres: [{name:'Action'},{name:'Comedy'}], themes: [], demographics: [{name:'Shounen'}] },
    { mal_id: 44511, title: 'Chainsaw Man', title_japanese: 'チェンソーマン', score: 8.5, year: 2022, episodes: 12, status: 'Finished Airing', type: 'TV', synopsis: 'Denji se fusiona con Pochita...', images: { webp: { image_url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=300', large_image_url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800' } }, genres: [{name:'Action'},{name:'Supernatural'}], themes: [], demographics: [{name:'Shounen'}] },
    { mal_id: 39535, title: 'Mushoku Tensei', title_japanese: '無職転生', score: 8.7, year: 2021, episodes: 23, status: 'Finished Airing', type: 'TV', synopsis: 'Reencarnación en mundo de fantasía...', images: { webp: { image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300', large_image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800' } }, genres: [{name:'Adventure'},{name:'Fantasy'}], themes: [], demographics: [] },
    { mal_id: 49596, title: 'Blue Lock', title_japanese: 'ブルーロック', score: 8.1, year: 2022, episodes: 24, status: 'Finished Airing', type: 'TV', synopsis: '300 delanteros compiten...', images: { webp: { image_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=300', large_image_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800' } }, genres: [{name:'Sports'},{name:'Shounen'}], themes: [], demographics: [{name:'Shounen'}] },
    { mal_id: 37521, title: 'Vinland Saga', title_japanese: 'ヴィンランド・サガ', score: 8.7, year: 2019, episodes: 24, status: 'Finished Airing', type: 'TV', synopsis: 'Thorfinn en la era vikinga...', images: { webp: { image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300', large_image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800' } }, genres: [{name:'Action'},{name:'Adventure'},{name:'Historical'}], themes: [], demographics: [{name:'Seinen'}] },
    { mal_id: 42310, title: 'Cyberpunk: Edgerunners', title_japanese: 'サイバーパンク エッジランナーズ', score: 8.6, year: 2022, episodes: 10, status: 'Finished Airing', type: 'TV', synopsis: 'David Martinez en Night City...', images: { webp: { image_url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=300', large_image_url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800' } }, genres: [{name:'Action'},{name:'Sci-Fi'}], themes: [], demographics: [] },
    { mal_id: 52588, title: 'Kaiju No. 8', title_japanese: '怪獣8号', score: 8.4, year: 2024, episodes: 12, status: 'Finished Airing', type: 'TV', synopsis: 'Kafka Hibino se transforma en kaiju...', images: { webp: { image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300', large_image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800' } }, genres: [{name:'Action'},{name:'Sci-Fi'}], themes: [], demographics: [{name:'Shounen'}] },
    { mal_id: 20, title: 'Naruto', title_japanese: 'ナルト', score: 8.0, year: 2002, episodes: 220, status: 'Finished Airing', type: 'TV', synopsis: 'El camino ninja de Naruto...', images: { webp: { image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300', large_image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800' } }, genres: [{name:'Action'},{name:'Adventure'},{name:'Fantasy'}], themes: [], demographics: [{name:'Shounen'}] },
    { mal_id: 813, title: 'Dragon Ball Z', title_japanese: 'ドラゴンボールZ', score: 8.2, year: 1989, episodes: 291, status: 'Finished Airing', type: 'TV', synopsis: 'Goku defiende el universo...', images: { webp: { image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300', large_image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800' } }, genres: [{name:'Action'},{name:'Adventure'},{name:'Fantasy'}], themes: [], demographics: [{name:'Shounen'}] },
  ];

  let filtered = FALLBACK_ANIMES;

  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(a => 
      a.title.toLowerCase().includes(q) || 
      a.title_japanese?.toLowerCase().includes(q) ||
      a.genres.some(g => g.name.toLowerCase().includes(q))
    );
  }

  if (genre && GENRE_MAP[genre.toLowerCase()]) {
    const genreId = GENRE_MAP[genre.toLowerCase()];
    // Filtrado simple por nombre de género
    const genreNames: Record<number, string[]> = {
      1: ['Action'], 2: ['Adventure'], 4: ['Comedy'], 8: ['Drama'],
      10: ['Fantasy'], 14: ['Horror'], 16: ['Magic'], 18: ['Mecha'],
      22: ['Romance'], 23: ['School'], 24: ['Sci-Fi'], 27: ['Shounen'],
      30: ['Sports'], 31: ['Supernatural'],
    };
    const names = genreNames[genreId] || [];
    filtered = filtered.filter(a => a.genres.some(g => names.includes(g.name)));
  }

  return filtered.map(a => ({
    ...a,
    poster: a.images?.webp?.image_url,
    banner: a.images?.webp?.large_image_url,
    genres: a.genres.map(g => g.name),
    themes: a.themes.map(t => t.name),
    demographics: a.demographics.map(d => d.name),
    scoreDisplay: a.score?.toFixed(1) || 'N/A',
    statusLabel: a.status === 'Currently Airing' ? 'En Emisión' 
      : a.status === 'Finished Airing' ? 'Finalizado'
      : a.status === 'Not yet aired' ? 'Próximamente'
      : a.status,
  }));
}