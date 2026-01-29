import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const guestGuard: CanActivateFn = (route, state) => {
  console.log('Guest Guard');
  console.log('Route: ', route);
  console.log('State: ', state);

  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.isLoggedIn() ? router.parseUrl('/') : true;

  // if (auth.isLoggedIn()) {
  //   router.navigate(['/']); // Sends the user to the dashboard if already logged in
  //   return false; // Blocks the route prevents the current route from loading
  // }

  // return true; // Allows the route to load
};
