import { Component, HostListener } from '@angular/core';
import { RouterOutlet,RouterModule} from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,             
  imports: [RouterModule],  
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  navbarScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.navbarScrolled = window.scrollY > 50;
  }
}
