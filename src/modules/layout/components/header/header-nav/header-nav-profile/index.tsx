import { useCallback } from 'react';
import { Link } from 'react-router-dom';

import { routes, storageKeys } from '~/app/types/enums';
import { useSelectUserAuth, useAppDispatch } from '~/common/hooks';
import { removeCredentials } from '~/modules/store/slices/auth.slice';
import { appStorage } from '~/modules/storage';
import userSvg from '~/assets/images/user.svg';
import './index.css';

const HeaderNavProfile = () => {
  const dispatch = useAppDispatch();
  const auth = useSelectUserAuth();

  const signOut = useCallback(() => {
    dispatch(removeCredentials());
    appStorage.removeItem(storageKeys.AUTH);
  }, [dispatch]);

  return (
    <div
      data-test-id="header-profile-nav"
      className="nav-header__inner profile-nav"
      tabIndex={0}
    >
      <span className="visually-hidden">Profile</span>
      <img src={userSvg} alt="profile" />
      <ul
        data-test-id="header-profile-nav-list"
        className="profile-nav__list"
      >
        <li
          data-test-id="header-profile-nav-username"
          className="profile-nav__item"
        >
          {auth.user?.fullName}
        </li>
        <li className="profile-nav__item">
          <Link
            onClick={signOut}
            data-test-id="header-profile-nav-sign-out"
            to={routes.SIGN_IN}
            className="profile-nav__sign-out button"
          >
            Sign Out
          </Link>
        </li>
      </ul>
    </div>
  )
}

export { HeaderNavProfile }