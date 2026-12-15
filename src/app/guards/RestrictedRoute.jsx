import { Outlet, Navigate } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';
import { selectIsLoggedIn } from '@/features/auth/state/selectors';

export const RestrictedRoute = () => {
  const isLoggedIn = useAppSelector(selectIsLoggedIn);

  return isLoggedIn ? <Navigate to="/dashboard" replace /> : <Outlet />;
};
