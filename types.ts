
export enum Sphere {
  Municipal = 'municipal',
  Estadual = 'estadual',
  Federal = 'federal',
}

export interface Source {
  web?: {
    uri: string;
    title: string;
  };
  maps?: {
    uri: string;
    title: string;
  };
}

export interface Favorite {
  id: string;
  timestamp: number;
  query: string;
  sphere: Sphere;
  law: string;
  actType: string;
  searchType: string;
  startDate: string;
  endDate: string;
  lawStatus: string;
  jurisprudence: boolean;
  response: string;
  sources: Source[];
}

export interface HistoryItem extends Favorite {
  // HistoryItem shares the same structure as Favorite
}