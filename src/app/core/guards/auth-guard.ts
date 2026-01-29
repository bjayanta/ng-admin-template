import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.isLoggedIn() ? true : router.parseUrl('/login');

  // if (auth.isLoggedIn()) {
  //   return true; // Allows the route to load.
  // }

  // router.navigate(['/login']); // Sends the user to the login page if not logged in
  // return false; // Prevents the current route from loading
};
