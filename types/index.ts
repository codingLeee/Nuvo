export interface Blog {
  title: string;
  tag: 'market' | 'insights';
  image: string;
  description?: string;
  date: string;
  link: string;
}