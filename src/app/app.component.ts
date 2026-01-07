import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { MenuController } from '@ionic/angular';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {

  showMenu = false;


  public appPages = [
    { title: 'Extract Data', url: '/folder/inbox', icon: 'mail' },
    { title: 'Sample Data', url: '/sample', icon: 'document' },
    { title: 'Logout', url: 'onboard', icon: 'log-out' },
  ];
  public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];
  constructor(
    private router: Router,
    private menuCtrl: MenuController
  ) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.checkMenuVisibility();
      }
    });
  }

  goTo(url:any){
    localStorage.setItem("onboardingDone","false");
    this.router.navigate(['/'+url]);
  }


  checkMenuVisibility() {
    const completed = localStorage.getItem('onboardingDone') === 'true';

    if (completed) {
      this.showMenu = true;
      this.menuCtrl.enable(true);
    } else {
      this.showMenu = false;
      this.menuCtrl.enable(false);
    }
  }
}
