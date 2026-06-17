import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Todo } from '../../Todo';

@Component({
  selector: 'app-todo-item',
  imports: [],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem {
  @Input() todo!: Todo; // ✅ declare the input property
  @Output() todoDelete: EventEmitter<Todo> = new EventEmitter<Todo>(); // ✅ declare the output event emitter
  @Output() todoCheckbox: EventEmitter<Todo> = new EventEmitter<Todo>(); // ✅ declare the output event emitter for checkbox

  onClick(todo: Todo) {
    console.log("Delete button clicked for todo:", this.todo);
    this.todoDelete.emit(this.todo);
  }
  onCheckboxClick(todo: Todo) {
    this.todoCheckbox.emit(this.todo);
  }
}