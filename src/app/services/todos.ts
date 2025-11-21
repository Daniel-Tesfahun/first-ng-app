import { inject, Injectable } from '@angular/core';
import { Todo } from '../models/todo.types';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TodosSevice {
  http = inject(HttpClient);

  // todoItems: Array<Todo> = [
  //   {
  //     title: 'Groceries',
  //     id: 0,
  //     userId: 1,
  //     completed: false,
  //   },
  //   {
  //     title: 'Car Wash',
  //     id: 1,
  //     userId: 1,
  //     completed: false,
  //   },
  // ];

  getTodosFromApi() {
    const url = `https://jsonplaceholder.typicode.com/todos`;
    return this.http.get<Array<Todo>>(url);
  }
}
