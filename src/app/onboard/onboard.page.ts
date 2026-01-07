import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-onboard',
  templateUrl: './onboard.page.html',
  styleUrls: ['./onboard.page.scss'],
  standalone: false,
})
export class OnboardPage implements OnInit {

  
  slideOpts = {
    initialSlide: 0,
    speed: 400,
    direction: 'horizontal',
    rtl: true,
  };

  constructor(private router: Router) {}

  startApp() {
    localStorage.setItem("onboardingDone","true");
    this.router.navigateByUrl('/folder/inbox');
  }



  ngOnInit() {
  }

}
