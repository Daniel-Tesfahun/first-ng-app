import { Component, inject, OnInit, signal } from '@angular/core';
import { TodosSevice } from '../services/todos';
import { Todo } from '../models/todo.types';
import { catchError } from 'rxjs';

@Component({
  selector: 'app-todos',
  imports: [],
  templateUrl: './todos.html',
  styleUrl: './todos.scss',
})
export class Todos implements OnInit {
  todoService = inject(TodosSevice);
  todoItems = signal<Array<Todo>>([]);

  ngOnInit(): void {
    this.todoService
      .getTodosFromApi()
      .pipe(
        catchError((err) => {
          console.log(err);
          throw err;
        })
      )
      .subscribe((todo) => {
        this.todoItems.set(todo);
      });
  }
}
