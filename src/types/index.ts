export type INavLink = {
  imgURL: string;
  route: string;
  label: string;
};

export type IUpdateUser = {
  id: string;
  name: string;
  bio: string;
  avatar: URL | string;
};

export type INewPost = {
  caption: string;
  media: string[];
};

export type IUpdatePost = {
  caption: string;
  media: string[];
  new_media?: string[];
};

export type IUser = {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  unique_id?: string;
  isFollowed?: boolean;
};

export type INewUser = {
  name: string;
  email: string;
  username: string;
  password: string;
};


export type IPost = {
  id: number;
  user_id: number;
  caption: string;
  user: PostUser;
  media: string[];
  timestamp: string;
  _count: {
    likes: number;
    comments: number;
  },
  isLiked: boolean,
  isBookmarked: boolean,
}

type PostUser = {
  id: number;
  username: string;
  avatar: string;
  isFollowed?: boolean
}

export type PostMedia = {
  id: number;
  link_url: string;
  timestamp: string;
}

export interface SuggestedUser {
    id: number
    username: string
    name: string
    avatar: string
    isFollowed?: boolean
    bio?: string
}

export interface IComment {
    id: number
    content: string
    timestamp: string
    user: {
        id: number
        username: string
        avatar: string
    }
}

export interface INewComment {
    content: string
}