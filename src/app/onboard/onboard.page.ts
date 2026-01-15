import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-onboard',
  templateUrl: './onboard.page.html',
  styleUrls: ['./onboard.page.scss'],
  standalone: false,
})
export class OnboardPage implements OnInit {

  sessionId: any = '';
  slideOpts = {
    initialSlide: 0,
    speed: 400,
    direction: 'horizontal',
    rtl: true,
  };

  constructor(private router: Router) {}

  startApp() {
    localStorage.setItem("onboardingDone","true");  
    this.generateSessionId();
    this.router.navigateByUrl('/folder/inbox');
  }

  
  /** Generate a fresh session ID */
  private generateSessionId(): string {
    let session = 'sess_' + Date.now() + '_' + Math.random().toString(36).substring(2);
    localStorage.setItem("sessionId",session);
    // if(localStorage.getItem("sessionId")){
    //   this.sessionId = localStorage.getItem("sessionId")
    // }else{
    //   this.sessionId = session;
    //   localStorage.setItem("sessionId",this.sessionId);
    // }

    return session;
    //return 'sess_' + Date.now() + '_' + Math.random().toString(36).substring(2);
  }



  ngOnInit() {
  }

}
