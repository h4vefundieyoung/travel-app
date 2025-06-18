import { HeaderLogo } from './header-logo';
import { HeaderNav } from './header-nav';
import { useSelectUserAuth } from '~/common/hooks';
import './index.css';


const AppHeader = () => {
  const { token } = useSelectUserAuth();

  return (
    <header className="header">
      <div className="header__inner">
        <HeaderLogo />
        {token && <HeaderNav />}
      </div>
    </header>
  )
}

export { AppHeader }