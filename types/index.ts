export type Vote = 'niche' | 'mainstream';

export interface Comment {
  id: string;
  username: string;
  text: string;
  timestamp: string;
}

export interface Video {
  id: string;
  title: string;
  uploaderName: string;
  uri: string;
  thumbnail?: string;
  nicheVotes: number;
  mainstreamVotes: number;
  comments: Comment[];
}

export interface VoteRecord {
  videoId: string;
  vote: Vote;
}

