export const listenCategories = [
  { id: 'ost', title: 'OST Anime' },
  { id: 'non', title: 'Non-Anime' },
  { id: 'remix', title: 'Remix' },
  { id: 'instrumental', title: 'Instrumental' },
  { id: 'islamic', title: 'Islamic' },
];

const art = (path: string) => `https://is1-ssl.mzstatic.com/image/thumb/${path}/400x400bb.jpg`;

export const songCovers = {
  kickBack: art('Music122/v4/4e/a8/75/4ea875d1-bdb6-9b83-185a-646391cbffbd/4547366589849.jpg'),
  monokrom: art('Music18/v4/d1/8f/41/d18f41cf-45e4-39f4-4d10-0a0af01f7eb7/cover.jpg'),
  bohemian: art('Music211/v4/8b/0a/ea/8b0aea60-6f4a-195b-5958-cdf459c2333b/602527644271.jpg'),
};
