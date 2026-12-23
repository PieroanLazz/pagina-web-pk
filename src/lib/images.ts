/**
 * Sistema de imágenes profesional para anime
 * Fuentes: Jikan/MAL, AniList, Kitsu, TMDB, CDN optimizados
 */

export interface AnimeImageSet {
  poster: string;      // 2:3 ratio - para cards
  banner: string;      // 16:9 ratio - para hero/banner
  thumbnail: string;   // 16:9 pequeño - para episodios
  large: string;       // Alta calidad - para detalle
}

export interface ImageSource {
  name: string;
  baseUrl: string;
  priority: number;
  getPoster: (id: string, title: string) => string;
  getBanner: (id: string, title: string) => string;
  getThumbnail: (id: string, title: string) => string;
}

// ──────────────────────────────────────────────
// FUENTES DE IMÁGENES CONFIABLES
// ──────────────────────────────────────────────

const IMAGE_SOURCES: ImageSource[] = [
  {
    name: 'Jikan/MAL',
    baseUrl: 'https://cdn.myanimelist.net/images',
    priority: 1,
    getPoster: (id) => `https://cdn.myanimelist.net/images/anime/${id}/${id}l.jpg`,
    getBanner: (id) => `https://cdn.myanimelist.net/images/anime/${id}/${id}l.jpg`,
    getThumbnail: (id) => `https://cdn.myanimelist.net/images/anime/${id}/${id}t.jpg`,
  },
  {
    name: 'AniList CDN',
    baseUrl: 'https://img.anili.st/media',
    priority: 2,
    getPoster: (id) => `https://img.anili.st/media/${id}`,
    getBanner: (id) => `https://img.anili.st/media/${id}/banner`,
    getThumbnail: (id) => `https://img.anili.st/media/${id}/thumb`,
  },
  {
    name: 'Kitsu',
    baseUrl: 'https://media.kitsu.io',
    priority: 3,
    getPoster: (id) => `https://media.kitsu.io/anime/poster_images/${id}/original.jpg`,
    getBanner: (id) => `https://media.kitsu.io/anime/cover_images/${id}/original.jpg`,
    getThumbnail: (id) => `https://media.kitsu.io/anime/poster_images/${id}/medium.jpg`,
  },
  {
    name: 'TMDB',
    baseUrl: 'https://image.tmdb.org/t/p',
    priority: 4,
    getPoster: (id) => `https://image.tmdb.org/t/p/w500/${id}`,
    getBanner: (id) => `https://image.tmdb.org/t/p/w1280/${id}`,
    getThumbnail: (id) => `https://image.tmdb.org/t/p/w300/${id}`,
  },
  {
    name: 'AnimeCorner',
    baseUrl: 'https://animecorner.me',
    priority: 5,
    getPoster: (id, title) => `https://animecorner.me/wp-content/uploads/${slugify(title)}-poster.jpg`,
    getBanner: (id, title) => `https://animecorner.me/wp-content/uploads/${slugify(title)}-banner.jpg`,
    getThumbnail: (id, title) => `https://animecorner.me/wp-content/uploads/${slugify(title)}-thumb.jpg`,
  },
];

// ──────────────────────────────────────────────
// IMÁGENES DE FALLBACK DE ALTA CALIDAD (Unsplash curadas)
// ──────────────────────────────────────────────

export const CURATED_FALLBACKS: Record<string, AnimeImageSet> = {
  'jujutsu-kaisen': {
    poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop&q=85&auto=format',
    banner: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1920&h=1080&fit=crop&q=90&auto=format',
    thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=320&h=180&fit=crop&q=80&auto=format',
    large: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&h=1200&fit=crop&q=90&auto=format',
  },
  'sousou-no-frieren': {
    poster: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=600&fit=crop&q=85&auto=format',
    banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920&h=1080&fit=crop&q=90&auto=format',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=320&h=180&fit=crop&q=80&auto=format',
    large: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=1200&fit=crop&q=90&auto=format',
  },
  'solo-leveling': {
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=600&fit=crop&q=85&auto=format',
    banner: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920&h=1080&fit=crop&q=90&auto=format',
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=320&h=180&fit=crop&q=80&auto=format',
    large: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&h=1200&fit=crop&q=90&auto=format',
  },
  'cyberpunk-edgerunners': {
    poster: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=400&h=600&fit=crop&q=85&auto=format',
    banner: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1920&h=1080&fit=crop&q=90&auto=format',
    thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=320&h=180&fit=crop&q=80&auto=format',
    large: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&h=1200&fit=crop&q=90&auto=format',
  },
  'chainsaw-man': {
    poster: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&h=600&fit=crop&q=85&auto=format',
    banner: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1920&h=1080&fit=crop&q=90&auto=format',
    thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=320&h=180&fit=crop&q=80&auto=format',
    large: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&h=1200&fit=crop&q=90&auto=format',
  },
  'spy-x-family': {
    poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop&q=85&auto=format',
    banner: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1920&h=1080&fit=crop&q=90&auto=format',
    thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=320&h=180&fit=crop&q=80&auto=format',
    large: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&h=1200&fit=crop&q=90&auto=format',
  },
  'demon-slayer': {
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=600&fit=crop&q=85&auto=format',
    banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&h=1080&fit=crop&q=90&auto=format',
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=320&h=180&fit=crop&q=80&auto=format',
    large: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=1200&fit=crop&q=90&auto=format',
  },
  'attack-on-titan': {
    poster: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&h=600&fit=crop&q=85&auto=format',
    banner: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1920&h=1080&fit=crop&q=90&auto=format',
    thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=320&h=180&fit=crop&q=80&auto=format',
    large: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&h=1200&fit=crop&q=90&auto=format',
  },
  'one-piece': {
    poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop&q=85&auto=format',
    banner: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1920&h=1080&fit=crop&q=90&auto=format',
    thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=320&h=180&fit=crop&q=80&auto=format',
    large: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&h=1200&fit=crop&q=90&auto=format',
  },
  'naruto': {
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=600&fit=crop&q=85&auto=format',
    banner: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920&h=1080&fit=crop&q=90&auto=format',
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=320&h=180&fit=crop&q=80&auto=format',
    large: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&h=1200&fit=crop&q=90&auto=format',
  },
  'dragon-ball': {
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=600&fit=crop&q=85&auto=format',
    banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&h=1080&fit=crop&q=90&auto=format',
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=320&h=180&fit=crop&q=80&auto=format',
    large: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=1200&fit=crop&q=90&auto=format',
  },
  'default': {
    poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop&q=85&auto=format',
    banner: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1920&h=1080&fit=crop&q=90&auto=format',
    thumbnail: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=320&h=180&fit=crop&q=80&auto=format',
    large: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&h=1200&fit=crop&q=90&auto=format',
  },
};

// ──────────────────────────────────────────────
// UTILIDADES
// ──────────────────────────────────────────────

function slugify(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

function getAnimeKey(title: string, id?: string | number): string {
  const slug = slugify(title);
  // Mapeo de títulos conocidos
  const known: Record<string, string> = {
    'jujutsu kaisen': 'jujutsu-kaisen',
    'sousou no frieren': 'sousou-no-frieren',
    'frieren': 'sousou-no-frieren',
    'solo leveling': 'solo-leveling',
    'cyberpunk edgerunners': 'cyberpunk-edgerunners',
    'chainsaw man': 'chainsaw-man',
    'spy x family': 'spy-x-family',
    'spy × family': 'spy-x-family',
    'demon slayer': 'demon-slayer',
    'kimetsu no yaiba': 'demon-slayer',
    'attack on titan': 'attack-on-titan',
    'shingeki no kyojin': 'attack-on-titan',
    'one piece': 'one-piece',
    'naruto': 'naruto',
    'naruto shippuden': 'naruto',
    'dragon ball z': 'dragon-ball',
    'dragon ball super': 'dragon-ball',
    'dragon ball': 'dragon-ball',
    'my hero academia': 'my-hero-academia',
    'boku no hero academia': 'my-hero-academia',
    'tokyo ghoul': 'tokyo-ghoul',
    'death note': 'death-note',
    'fullmetal alchemist': 'fullmetal-alchemist',
    'fmab': 'fullmetal-alchemist',
    'hunter x hunter': 'hunter-x-hunter',
    'hunter × hunter': 'hunter-x-hunter',
    'one punch man': 'one-punch-man',
    'mob psycho 100': 'mob-psycho-100',
    'vinland saga': 'vinland-saga',
    'tokyo revengers': 'tokyo-revengers',
    'kaiju no 8': 'kaiju-no-8',
    'kaijuu 8-gou': 'kaiju-no-8',
    'oshi no ko': 'oshi-no-ko',
    'bleach': 'bleach',
    'fairy tail': 'fairy-tail',
    'black clover': 'black-clover',
    'blue lock': 'blue-lock',
    'mushoku tensei': 'mushoku-tensei',
    're:zero': 're-zero',
    'rezero': 're-zero',
    'overlord': 'overlord',
    'that time i got reincarnated as a slime': 'tensei-slime',
    'tensei shitara slime': 'tensei-slime',
    'konosuba': 'konosuba',
    'kono subarashii sekai': 'konosuba',
  };
  
  return known[slug] || slug;
}

// ──────────────────────────────────────────────
// FUNCIÓN PRINCIPAL: OBTENER IMÁGENES OPTIMIZADAS
// ──────────────────────────────────────────────

export function getAnimeImages(
  title: string, 
  malId?: string | number,
  anilistId?: string | number
): AnimeImageSet {
  const key = getAnimeKey(title, malId?.toString());
  const curated = CURATED_FALLBACKS[key] || CURATED_FALLBACKS.default;
  
  // Si tenemos ID de MAL, intentamos construir URL de CDN
  if (malId) {
    const idStr = malId.toString();
    return {
      poster: `https://cdn.myanimelist.net/images/anime/${idStr.slice(-2)}/${idStr}l.jpg`,
      banner: `https://cdn.myanimelist.net/images/anime/${idStr.slice(-2)}/${idStr}l.jpg`,
      thumbnail: `https://cdn.myanimelist.net/images/anime/${idStr.slice(-2)}/${idStr}t.jpg`,
      large: curated.large,
    };
  }
  
  return curated;
}

// ──────────────────────────────────────────────
// COMPONENTE DE IMAGEN CON FALLBACK AUTOMÁTICO (client-side)
// ──────────────────────────────────────────────

export const ANIME_IMAGE_JS = `
(function() {
  // Cache de imágenes que fallaron
  const failedImages = new Set();
  const loadedImages = new Set();
  
  // Fallbacks curados por título
  const FALLBACKS = {
    'jujutsu kaisen': 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop&q=85',
    'sousou no frieren': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=600&fit=crop&q=85',
    'solo leveling': 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=600&fit=crop&q=85',
    'cyberpunk edgerunners': 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=400&h=600&fit=crop&q=85',
    'chainsaw man': 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&h=600&fit=crop&q=85',
    'default': 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop&q=85',
  };
  
  function getFallback(title) {
    const key = title.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '');
    for (const [k, v] of Object.entries(FALLBACKS)) {
      if (key.includes(k)) return v;
    }
    return FALLBACKS.default;
  }
  
  function setupImage(img) {
    if (img.dataset.fallbackHandled) return;
    img.dataset.fallbackHandled = 'true';
    
    const title = img.alt || img.dataset.title || '';
    const src = img.src;
    
    img.addEventListener('error', function onError() {
      if (failedImages.has(src)) return;
      failedImages.add(src);
      
      // Intentar siguiente fuente
      const fallback = getFallback(title);
      if (src !== fallback) {
        img.src = fallback;
        failedImages.delete(src); // Permitir retry
      } else {
        // Último recurso: placeholder SVG
        img.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgNjAwIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iIzExMTMxOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNDQ0IiBmb250LWZhbWlseT0ic3lzdGVtLXVpIiBmb250LXNpemU9IjI0Ij5JbWFnZW4gbm8gZGlzcG9uaWJsZTwvdGV4dD48L3N2Zz4=';
      }
    });
    
    img.addEventListener('load', function onLoad() {
      loadedImages.add(src);
      img.classList.add('loaded');
    });
  }
  
  // Observer para lazy loading + fallback
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src && !img.src.includes(img.dataset.src)) {
          img.src = img.dataset.src;
        }
        setupImage(img);
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '100px' });
  
  // Auto-inicializar
  document.querySelectorAll('img[data-src], img.anime-img').forEach(img => {
    observer.observe(img);
    setupImage(img);
  });
  
  // Re-observar en navegación SPA
  window.addEventListener('astro:after-swap', () => {
    document.querySelectorAll('img[data-src], img.anime-img').forEach(img => {
      observer.observe(img);
      setupImage(img);
    });
  });
})();
`;

// ──────────────────────────────────────────────
// PLACEHOLDER SVG BASE64 (para skeleton loading)
// ──────────────────────────────────────────────

export const PLACEHOLDER_SVG = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgNjAwIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iIzExMTMxOSIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMxYTEzMWUiLz48c3RvcCBvZmZzZXQ9IjUwJSIgc3RvcC1jb2xvcj0iIzIzMjczOSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzFhMTMxZSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ieCIgZnJvbT0iLTQwMCIgdG89IjQwMCIgZHVyPSIxLjVzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIvPjwvc3ZnPg==`;

// ──────────────────────────────────────────────
// MAPEO DE GÉNEROS A COLORES/GRADIENTES
// ──────────────────────────────────────────────

export const GENRE_STYLES: Record<string, { gradient: string; emoji: string; color: string }> = {
  action: { gradient: 'from-red-500 via-orange-500 to-red-600', emoji: '⚡', color: '#EF4444' },
  adventure: { gradient: 'from-green-500 via-teal-500 to-green-600', emoji: '🗺️', color: '#22C55E' },
  comedy: { gradient: 'from-yellow-400 via-amber-500 to-orange-500', emoji: '😄', color: '#F59E0B' },
  drama: { gradient: 'from-purple-500 via-pink-500 to-rose-500', emoji: '🎭', color: '#A855F7' },
  fantasy: { gradient: 'from-violet-500 via-purple-500 to-fuchsia-500', emoji: '✨', color: '#8B5CF6' },
  horror: { gradient: 'from-red-900 via-black to-red-900', emoji: '👻', color: '#7F1D1D' },
  mystery: { gradient: 'from-gray-700 via-purple-900 to-gray-900', emoji: '🔍', color: '#6B7280' },
  romance: { gradient: 'from-pink-400 via-rose-500 to-red-500', emoji: '💕', color: '#EC4899' },
  scifi: { gradient: 'from-cyan-500 via-blue-500 to-indigo-500', emoji: '🚀', color: '#06B6D4' },
  sliceoflife: { gradient: 'from-green-300 via-emerald-400 to-teal-400', emoji: '🌸', color: '#34D399' },
  sports: { gradient: 'from-blue-500 via-sky-500 to-blue-600', emoji: '⚽', color: '#3B82F6' },
  supernatural: { gradient: 'from-purple-600 via-indigo-600 to-purple-700', emoji: '👁️', color: '#7C3AED' },
  thriller: { gradient: 'from-gray-800 via-red-900 to-black', emoji: '😨', color: '#1F2937' },
  isekai: { gradient: 'from-pink-500 via-purple-500 to-indigo-500', emoji: '🌀', color: '#D946EF' },
  shounen: { gradient: 'from-orange-500 via-red-500 to-orange-600', emoji: '🔥', color: '#F97316' },
  seinen: { gradient: 'from-gray-700 via-gray-900 to-black', emoji: '🎯', color: '#374151' },
  shoujo: { gradient: 'from-pink-300 via-rose-400 to-pink-500', emoji: '💖', color: '#F472B6' },
  mecha: { gradient: 'from-slate-500 via-blue-500 to-slate-600', emoji: '🤖', color: '#64748B' },
  music: { gradient: 'from-fuchsia-500 via-pink-500 to-rose-500', emoji: '🎵', color: '#D946EF' },
  historical: { gradient: 'from-amber-700 via-orange-700 to-amber-800', emoji: '🏛️', color: '#B45309' },
  military: { gradient: 'from-green-800 via-olive-700 to-green-900', emoji: '🎖️', color: '#166534' },
  psychological: { gradient: 'from-purple-900 via-gray-900 to-black', emoji: '🧠', color: '#581C87' },
  school: { gradient: 'from-blue-400 via-indigo-400 to-blue-500', emoji: '🏫', color: '#3B82F6' },
};