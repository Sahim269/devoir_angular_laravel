import { Component, inject, OnInit, signal } from '@angular/core';
import { Task, TaskWithData } from '../../models/task.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TasksService } from '../../services/tasks.service';
import { AuthService } from '../../../../core/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tasks-page',
  imports: [ReactiveFormsModule,],
  templateUrl: './tasks-page.html',
  styleUrl: './tasks-page.css',
})
export class TasksPage implements OnInit {
  readonly tasks = signal<Task[]>([]);
  readonly loading = signal(false);

  private readonly fb = inject(FormBuilder);
  private readonly taskService = inject(TasksService);
  private readonly router = inject(Router);
  readonly authService = inject(AuthService);

  ngOnInit() {
    this.loadTasks();
    console.log("Tasks:", this.tasks());
  }

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(255)]],
    description: ['']
  });

  loadTasks() {
    this.loading.set(true);

    this.taskService.list().subscribe({
      next: (response: TaskWithData) => {
        this.tasks.set(response.data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    })
  }

  createTask() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.taskService.create(this.form.getRawValue()).subscribe(() => {
      this.form.reset();
      this.loadTasks();
    });
  }

  logout() {
    this.loading.set(true);

    this.authService.logout().subscribe(() => {
      this.loading.set(false);
      this.router.navigateByUrl('/login');
    })
  }

  deleteTask(id: number) {
    this.loading.set(true);

    this.taskService.remove(id).subscribe(() => {
      this.loading.set(false);
      this.loadTasks();
    })
  }

  toggleTaskDone(task: Task) {
    this.loading.set(true);
    this.taskService.update(task.id, { ...task, is_done: !task.is_done }).subscribe(() => {
      this.loading.set(false);
      this.tasks.update((tasks) => tasks.map((t) => t.id === task.id ? { ...t, is_done: !t.is_done } : t));
    });
  }
}
