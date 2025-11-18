import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router';
import { useAuthStore } from '../stores/auth.store';

const isAdminGuard = async (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
) => {
  const authstore = useAuthStore();

  await authstore.checkAuthStatus();

  return authstore.isAdmin ? next() : next({ name: 'home' });
};

export default isAdminGuard;
