import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-home',
  templateUrl: './todo-home.html',
  imports: [FormsModule],
  standalone: true,
  styleUrls: ['./todo-home.css']
})
export class TodoHome {
  task = signal('');
  taskObj = signal<Task[]>([

  ])
  addTask(): void {
    if (this.task().trim() === '') {
      return;
    }
    const newTask: Task = {
      id: this.taskObj().length + 1,
      title: this.task(),
      completed: false
    };
    this.taskObj.update(tasks => [...tasks, newTask]);
    this.task.set('');
  }


  toggleTaskCompletion(taskId: number): void {
    this.taskObj.update(tasks =>
      tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
    );
  }


  removeTask(taskId: number): void {
    this.taskObj.update(tasks => {
      return tasks.filter(t => t.id !== taskId);
    });
  }

}

interface Task {
  id: number;
  title: string;
  completed: boolean;
}