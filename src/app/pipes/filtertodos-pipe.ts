import { Pipe, PipeTransform } from '@angular/core';
import { Todo } from '../models/todo.types';

@Pipe({
  name: 'filtertodos',
})
export class FiltertodosPipe implements PipeTransform {
  transform(todos: Todo[], searchTerm: string): Todo[] {
    if (!searchTerm) {
      return todos;
    }

    const text = searchTerm.toLowerCase();
    return todos.filter((todo) => {
      return todo.title.toLowerCase().includes(text);
    });
  }
}
