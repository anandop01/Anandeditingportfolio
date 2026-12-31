export interface ShowcaseVideo {
  id: string;
  number: string;
  title: string;
  category: string;
  duration: string;
  /** YouTube video ID extracted from the Shorts URL */
  youtubeId: string;
  /** Original YouTube Shorts URL */
  youtubeUrl: string;
  /** High-res 9:16 YouTube thumbnail */
  posterSrc: string;
}

export const SHOWCASE_VIDEOS: ShowcaseVideo[] = [
  {
    id: 'talking-head',
    number: '01',
    title: 'Talking Head Edit',
    category: 'Creator Short-Form',
    duration: '00:43',
    youtubeId: 'XaYXMcrXSpo',
    youtubeUrl: 'https://youtube.com/shorts/XaYXMcrXSpo?feature=share',
    posterSrc: 'https://i.ytimg.com/vi/XaYXMcrXSpo/oar2.jpg',
  },
  {
    id: 'saas-ad',
    number: '02',
    title: 'SaaS Ad',
    category: 'Kinetic Motion',
    duration: '00:53',
    youtubeId: '34VZ64tPaMs',
    youtubeUrl: 'https://youtube.com/shorts/34VZ64tPaMs?feature=share',
    posterSrc: 'https://i.ytimg.com/vi/34VZ64tPaMs/oar2.jpg',
  },
  {
    id: 'typography-motion',
    number: '03',
    title: 'Typography + Motion',
    category: 'Rhythm & Visuals',
    duration: '00:52',
    youtubeId: 'F9xCwGbw0lw',
    youtubeUrl: 'https://youtube.com/shorts/F9xCwGbw0lw?feature=share',
    posterSrc: 'https://i.ytimg.com/vi/F9xCwGbw0lw/oar2.jpg',
  },
  {
    id: 'uk-payment-v2',
    number: '04',
    title: '3rd UK Payment V2',
    category: 'Talking Head & Motion',
    duration: '00:43',
    youtubeId: '0WN9Y9muba4',
    youtubeUrl: 'https://youtube.com/shorts/0WN9Y9muba4',
    posterSrc: 'https://i.ytimg.com/vi/0WN9Y9muba4/oar2.jpg',
  },
  {
    id: 'nike',
    number: '05',
    title: 'Nike — $1B Tariff',
    category: 'Business Breakdown',
    duration: '00:49',
    youtubeId: 'ivZCXG8HVAU',
    youtubeUrl: 'https://youtube.com/shorts/ivZCXG8HVAU?feature=share',
    posterSrc: 'https://i.ytimg.com/vi/ivZCXG8HVAU/oar2.jpg',
  },
  {
    id: 'business-launch',
    number: '06',
    title: 'Business Launch',
    category: 'Product & UI Cut',
    duration: '00:53',
    youtubeId: '072E5V152zk',
    youtubeUrl: 'https://youtube.com/shorts/072E5V152zk?feature=share',
    posterSrc: 'https://i.ytimg.com/vi/072E5V152zk/oar2.jpg',
  },
  {
    id: 'motion-graphics',
    number: '07',
    title: 'Motion Graphics',
    category: 'Tech Explainer',
    duration: '00:49',
    youtubeId: 'AKzhsynzWhk',
    youtubeUrl: 'https://youtube.com/shorts/AKzhsynzWhk?feature=share',
    posterSrc: 'https://i.ytimg.com/vi/AKzhsynzWhk/oar2.jpg',
  },
];
