import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Todo } from '../../Todo';
import { TodoItem } from '../todo-item/todo-item';
import { AddTodo } from '../add-todo/add-todo';

@Component({
  selector: 'app-todos',
  templateUrl: './todos.html',
  styleUrl: './todos.css',
  imports: [NgFor, TodoItem, AddTodo, NgIf,],
})
export class Todos implements OnInit {
  todos: Todo[];
  
  constructor() {
    const localItem = localStorage.getItem('todos');

    if (localItem === null) {
      this.todos = []; // ✅ nothing stored yet
    } 
    else{
      this.todos = JSON.parse(localItem); 
    }
}

  ngOnInit(): void {}
  deleteTodo(todo: Todo) {
    console.log("Todo to delete:", todo);
    const index = this.todos.indexOf(todo);
    this.todos.splice(index, 1);
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }
  addTodo(todo: Todo) {
    console.log(todo);
    this.todos.push(todo);
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }
  toggleToDo(todo: Todo) {
    const index = this.todos.indexOf(todo);
    this.todos[index].active = !this.todos[index].active;
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }
}