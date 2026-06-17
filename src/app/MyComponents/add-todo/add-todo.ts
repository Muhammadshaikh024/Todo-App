import { Component,Output,EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../Todo';

@Component({
  selector: 'app-add-todo',
  imports: [FormsModule],
  templateUrl: './add-todo.html',
  styleUrl: './add-todo.css',
})
export class AddTodo {
  title = '';
  desc = '';
  @Output() todoAdd: EventEmitter<Todo> = new EventEmitter<Todo>();

  onSubmit() {
    const newTodo = {
      title: this.title,
      description: this.desc,
      serialNum: 0, // You can set this to a unique value as needed
      active: true
    };
    console.log("New todo added:", newTodo);
    // Here you would typically emit an event or call a service to add the new todo to your list
    this.todoAdd.emit(newTodo);
  }
}