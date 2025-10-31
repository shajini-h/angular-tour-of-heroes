import { Component, signal } from '@angular/core';
import { Messages } from './messages/messages';
import { AppRoutingModule } from './app-routing-module';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Tour of Heroes');
}
