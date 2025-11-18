import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router';
import { useAuthStore } from '../stores/auth.store';
import { AuthStatus } from '../interfaces';

const isAuthenticatedGuard = async (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
) => {
  const authstore = useAuthStore();

  await authstore.checkAuthStatus();

  return authstore.authStatus === AuthStatus.Unauthenticated ? next({ name: 'login' }) : next();
};

export default isAuthenticatedGuard;
