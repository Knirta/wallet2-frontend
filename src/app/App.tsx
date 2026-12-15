import { useEffect } from 'react';
import Loader from '@/components/ui/Loader';
import { Toaster } from 'react-hot-toast';
import { RouterProvider } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from './hooks';
import { router } from './router.jsx';
import {
  selectIsAuthLoading,
  selectToken,
  selectUser,
} from '@/features/auth/state/selectors.js';
import { current } from '@/features/auth/state/operations.js';

const App = () => {
  const dispatch = useAppDispatch();
  const isAuthLoading = useAppSelector(selectIsAuthLoading);
  const token = useAppSelector(selectToken);
  const user = useAppSelector(selectUser);

  useEffect(() => {
    if (token && !user) {
      dispatch(current());
    }
  }, [dispatch, token, user]);

  return isAuthLoading ? (
    <Loader fullPage={true} />
  ) : (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <RouterProvider router={router} />
    </>
  );
};

export default App;
