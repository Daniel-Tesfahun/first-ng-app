import { Component, signal } from '@angular/core';
import { Greeting } from '../components/greeting/greeting';
import { Counter } from '../components/counter/counter';

@Component({
  selector: 'app-home',
  imports: [Greeting, Counter],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  homeMessage = signal('Hello, Let`s GO!!!!');

  keyUpHandler(event: KeyboardEvent) {
    console.log(`User pressed the ${event.key} key.`);
  }
}
