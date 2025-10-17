import { Component, signal } from '@angular/core';
import { TodoHome } from './components/todo-home/todo-home';

@Component({
  selector: 'app-root',
  imports: [TodoHome],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('angular20');
}
