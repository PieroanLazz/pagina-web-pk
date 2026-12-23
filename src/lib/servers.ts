export interface StreamingServer {
  id: string;
  name: string;
  icon: string;
  type: 'embed' | 'redirect';
  getBaseUrl: (animeTitle: string, episodeNum?: number) => string;
}

export const STREAMING_SERVERS: StreamingServer[] = [
  {
    id: 'server-tioanime',
    name: 'Servidor 1 (TioAnime)',
    icon: '⚡',
    type: 'redirect',
    getBaseUrl: (title: string) => {
      // Formato slug común en TioAnime
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      return `https://tioanime.com/anime/${slug}`;
    },
  },
  {
    id: 'server-animeflv',
    name: 'Servidor 2 (AnimeFLV)',
    icon: '🔥',
    type: 'redirect',
    getBaseUrl: (title: string) => {
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      return `https://www3.animeflv.net/anime/${slug}`;
    },
  },
  {
    id: 'server-crunchyroll',
    name: 'Servidor 3 (Oficial HD)',
    icon: '👑',
    type: 'redirect',
    getBaseUrl: (title: string) => {
      return `https://www.crunchyroll.com/es/search?q=${encodeURIComponent(title)}`;
    },
  },
  {
    id: 'server-jkanime',
    name: 'Servidor 4 (JKAnime)',
    icon: '💎',
    type: 'redirect',
    getBaseUrl: (title: string) => {
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/(^_|_$)+/g, '');
      return `https://jkanime.net/${slug}/`;
    },
  },
];
