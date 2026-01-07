import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const onboardingDone = localStorage.getItem('onboardingDone');
    const requiresAuth = route.data['requiresAuth'];
    console.log("requiresAuth >> ",requiresAuth)
   // const onboardingDone = localStorage.getItem('onboardingDone');

    // Example logic
    if (onboardingDone === 'true' && requiresAuth == false) {
      this.router.navigate(['/folder/inbox'])
      return false;
    }else 
    if(requiresAuth == true && onboardingDone === 'false'){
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
