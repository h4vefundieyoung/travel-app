import { HeaderLogo } from './header-logo';
import { HeaderNav } from './header-nav';

import './index.css';


const AppHeader = () => {
  return (
    <header className="header">
      <div className="header__inner">
        <HeaderLogo />
        <HeaderNav />
      </div>
    </header>
  )
}

export { AppHeader }