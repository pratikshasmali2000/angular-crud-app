import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html'
})
export class App {
  firstName = '';
  lastName = '';
  readonly registeredName = signal('');

  register(): void {
    const firstName = this.firstName.trim();
    const lastName = this.lastName.trim();

    if (!firstName || !lastName) {
      return;
    }

    this.registeredName.set(`${firstName} ${lastName}`);
  }
}
