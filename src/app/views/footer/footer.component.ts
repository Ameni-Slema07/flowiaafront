
// src/app/views/footer/footer.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `<footer class="text-center p-3 bg-light">© 2025 Flowia</footer>`,
  styles: [`
    footer { position: sticky; bottom: 0; width: 100%; }
  `]
})
export class FooterComponent {}
