export interface BlogType {
  author: {
    bio?: string;
    email: string;
    id: number;
    username: string;
  };
  content?: string;
  created_at: Date;
  id: number;
  slug: string;
  title: string;
  updated_at: Date;
}
