import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo-home',
  templateUrl: './todo-home.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  styleUrls: ['./todo-home.css']
})
export class TodoHome implements OnInit {
  taskForm!: FormGroup;
  taskObj = signal<Task[]>([]);

  constructor(private fb: FormBuilder) {}
  
  ngOnInit(): void {
    this.taskForm = this.fb.group({
      task: ['', Validators.required],
    });
  }

  addTask(): void {
    const value = this.taskForm.value.task?.trim();
    if (!value) return;

    const newTask: Task = {
      id: this.taskObj().length + 1,
      title: value,
      completed: false,
    };
    this.taskObj.update(tasks => [...tasks, newTask]);
    this.taskForm.reset();
  }

  toggleTaskCompletion(taskId: number): void {
    this.taskObj.update(tasks =>
      tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
    );
  }

  removeTask(taskId: number): void {
    this.taskObj.update(tasks => tasks.filter(t => t.id !== taskId));
  }
}

interface Task {
  id: number;
  title: string;
  completed: boolean;
}
