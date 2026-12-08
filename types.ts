export type TUser = {
  id: number;
  uname: string;
  password: string;
};

export type TPost = {
  id: number;
  title: string;
  link: string;
  description: string;
  creator: number;
  subgroup: string;
  voteTotal: number;
  comments: TComment[];
};

export type TComment = {
  id: number;
  post_id: number;
  creator: number;
  description: string;
  timestamp: number;
};

export type TVote = {
  user_id: number;
  post_id: number;
  value: number;
};
