import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from './auth.service';
import { UserRole } from '../../domain/usuario.model';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService);


  if (!authService.isAuthenticated()) {

    return router.createUrlTree(['/login']);
  }


  const rolesEsperadas = route.data['roles'] as UserRole[];

  if (rolesEsperadas && rolesEsperadas.length > 0) {
    const usuario = authService.currentUser();


    if (!usuario || !rolesEsperadas.includes(usuario.role)) {

      return router.createUrlTree(['/home']);
    }
  }

  return true;
};

export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);


  if (authService.isAuthenticated()) {
    return router.createUrlTree(['/home']);
  }

  return true;
};
