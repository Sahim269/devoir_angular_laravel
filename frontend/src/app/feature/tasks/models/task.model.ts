export interface Task {
  id: number;
  title: string;
  description: string;
  is_done: boolean;
  created_at: string;
  updated_at: string
}

export interface TaskWithData{
  data: Task[];
}

export interface PaginateResponse<T> {
  data: T[];
  link: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  }
}
