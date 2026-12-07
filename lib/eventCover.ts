// Seeded demo events were given random placeholder photos. Every demo event now
// carries a photograph that belongs to it, committed under /public so it cannot
// 404 or change, and the grid card and the detail page read the same file.
// Anything an organiser uploads is not a seed URL, so it passes straight through.
const DEMO_COVERS: Record<string, string> = {
  jazznight: '/assets/images/events/jazz-night.jpg',
  nextjsdeepdive: '/assets/images/events/nextjs-workshop.jpg',
  nile10k: '/assets/images/events/nile-10k.jpg',
  sunriseyoga: '/assets/images/events/sunrise-yoga.jpg',
  arabiccalligraphy: '/assets/images/events/arabic-calligraphy.jpg',
  desertsound: '/assets/images/events/desert-sound.jpg',
  ceramicsstudio: '/assets/images/events/ceramics-studio.jpg',
  alexstreetfood: '/assets/images/events/alex-street-food.jpg',
  foundersbreakfast: '/assets/images/events/founders-breakfast.jpg',
  aitoolsteams: '/assets/images/events/ai-tools-teams.jpg',
  sundaymarket: '/assets/images/events/sunday-market.jpg',
  portraitwalk: '/assets/images/events/portrait-walk.jpg',
};

export const eventImage = (imageUrl: string) => {
  const seed = /picsum\.photos\/seed\/([^/?#]+)/.exec(imageUrl || '');
  return seed && DEMO_COVERS[seed[1]] ? DEMO_COVERS[seed[1]] : imageUrl;
};
