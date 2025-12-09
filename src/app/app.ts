import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ComponentHeader } from './header/component-header/component-header';
import { ComponentFooter } from './footer/component-footer/component-footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ButtonModule, ComponentHeader, ComponentFooter],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Сервіс роботи з документами >');
}
