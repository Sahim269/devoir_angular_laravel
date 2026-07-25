import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task, TaskWithData } from '../models/task.model';

interface TaskPlayload {
  title: string;
  description?: string | null;
  is_done?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  constructor(
    private readonly http: HttpClient
  ) { }

  list() {
    return this.http.get<TaskWithData>('/api/tasks')
  }

  create(playload: TaskPlayload) {
    return this.http.post<Task>('/api/tasks', playload);
  }

  update(id: number, playload: TaskPlayload) {
    return this.http.put<Task>(`/api/tasks/${id}`, playload);
  }

  remove(id:number){
    return this.http.delete<void>(`/api/tasks/${id}`);
  }
}
