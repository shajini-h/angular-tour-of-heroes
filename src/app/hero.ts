export interface Hero {
  id: number;
  name: string;
  age: number;
  description?: string;
}

export interface Team { 
  id: number; 
  name: string; 
  leader: Hero; 
  members: Hero[]; 
}