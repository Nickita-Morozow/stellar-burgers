import { ProfileMenuUI } from '@ui';
import { useLocation } from 'react-router-dom';

import { useDispatch, useSelector } from '../../services/store';
import { logoutUser } from '../../services/userSlice';

export const ProfileMenu = (): React.JSX.Element => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();

  const isLoading = useSelector((state) => state.user.isLoading);

  const handleLogout = (): void => {
    if (isLoading) return;

    void dispatch(logoutUser());
  };

  return <ProfileMenuUI handleLogout={handleLogout} pathname={pathname} />;
};
