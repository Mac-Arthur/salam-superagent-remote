import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';

export const permissionGuard: CanActivateChildFn = (childRoute, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const requiredPermission = childRoute.data['permission'];

  if (!requiredPermission) {
    console.warn('No permission specified in route data.');
    return true; // No restriction if no permission is defined
  }

  if (auth.hasPermission(requiredPermission)) {
    return true;
  }

  router.navigateByUrl('/forbidden');
  return false;
};
