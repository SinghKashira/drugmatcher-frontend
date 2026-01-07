import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const onboardingDone = localStorage.getItem('onboardingDone');
    console.log("onboardingDone >> ",onboardingDone)
   // const onboardingDone = localStorage.getItem('onboardingDone');

    // Example logic
    if (onboardingDone === 'true') {
      this.router.navigate(['/folder/inbox'])
      return false;
    }

    // Redirect to onboarding or login
    // if (onboardingDone !== 'true') {
    //   this.router.navigate(['/onboard']);
    // } else {
    //   this.router.navigate(['/login']);
    // }

    return true;
  }
}
