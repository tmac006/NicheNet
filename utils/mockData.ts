import { Video } from '../types';

export const mockVideos: Video[] = [
  {
    id: '1',
    title: 'Underground Electronic Music',
    uploaderName: 'DJ_Underground',
    uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    nicheVotes: 342,
    mainstreamVotes: 128,
    comments: [
      { id: '1', username: 'musiclover', text: 'This is fire', timestamp: '2h ago' },
      { id: '2', username: 'techhead', text: 'What genre is this?', timestamp: '5h ago' },
      { id: '3', username: 'bassdrops', text: 'Drop is insane', timestamp: '1d ago' },
    ],
  },
  {
    id: '2',
    title: 'Mainstream Pop Hit',
    uploaderName: 'PopStarOfficial',
    uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    nicheVotes: 89,
    mainstreamVotes: 567,
    comments: [
      { id: '1', username: 'popfan', text: 'Love this song', timestamp: '1h ago' },
      { id: '2', username: 'charts', text: 'Number 1 on Billboard', timestamp: '3h ago' },
    ],
  },
  {
    id: '3',
    title: 'Indie Film Short',
    uploaderName: 'FilmMaker_Indie',
    uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    nicheVotes: 234,
    mainstreamVotes: 67,
    comments: [
      { id: '1', username: 'cinephile', text: 'Cinematography is beautiful', timestamp: '4h ago' },
    ],
  },
  {
    id: '4',
    title: 'Viral TikTok Dance',
    uploaderName: 'DanceCreator',
    uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    nicheVotes: 156,
    mainstreamVotes: 892,
    comments: [
      { id: '1', username: 'dancer', text: 'Easy tutorial pls', timestamp: '30m ago' },
      { id: '2', username: 'viral', text: 'Everyone doing this', timestamp: '2h ago' },
    ],
  },
  {
    id: '5',
    title: 'Obscure Art Documentary',
    uploaderName: 'ArtDocChannel',
    uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    nicheVotes: 445,
    mainstreamVotes: 23,
    comments: [
      { id: '1', username: 'artcritic', text: 'Underrated masterpiece', timestamp: '6h ago' },
    ],
  },
];

