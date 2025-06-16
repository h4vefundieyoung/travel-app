import { Link } from "react-router-dom";

import { routes } from "~/app/types/enums";
import { HeaderNavProfile } from "./header-nav-profile";

import briefcaseSvg from '/assets/images/briefcase.svg';
import './index.css'

const HeaderNav = () => {
  return (
    <nav data-test-id="header-nav" className="header__nav">
      <ul className="nav-header__list">
        <li className="nav-header__item" title="Bookings">
          <Link
            data-test-id="header-bookings-link"
            to={routes.BOOKING}
            className="nav-header__inner"
          >
            <span className="visually-hidden">Bookings</span>
            <img src={briefcaseSvg} alt="bookings" />
          </Link>
        </li>
        <li className="nav-header__item" title="Profile">
          <HeaderNavProfile />
        </li>
      </ul>
    </nav>
  )
}

export { HeaderNav }