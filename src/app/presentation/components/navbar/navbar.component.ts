import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

declare const bootstrap: any;

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  
    isMenuOpen = false;
  
    constructor(private router: Router) {
  
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(() => {
        const menu = document.getElementById('navbarToggleExternalContent');
  
        if (menu) {
          const collapse = bootstrap.Collapse.getInstance(menu);
  
          if (collapse) {
            collapse.hide();
          }
        }
      });
  }
}
  


