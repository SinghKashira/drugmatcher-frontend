import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { AlertController, MenuController } from '@ionic/angular';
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
    { title: 'My Searched Data', url: '/search', icon: 'search' },
    { title: 'Logout', url: 'onboard', icon: 'log-out' },
  ];
  public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];
  constructor(
    private router: Router,
    private menuCtrl: MenuController,
    private alertCtrl: AlertController
  ) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.checkMenuVisibility();
      }
    });
  }

  async goTo(url:any){
    const alert = await this.alertCtrl.create({
      header: 'Logout',
      message: 'Are you sure you want to logout?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Logout',
          role: 'destructive',
          handler: () => {
            this.logout(url);
          },
        },
      ],
    });
  
    await alert.present();
  }

  logout(url:any){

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
