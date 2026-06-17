import { Component,signal } from '@angular/core';
import { Todos } from "./MyComponents/todos/todos";
//import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  //imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Todos]
})
export class App {
  title = signal("My-todo-list");
  constructor(){
    // setTimeout(() => {
    //     this.title.set("Muhammad");
    // }, 2000);

  }
}
