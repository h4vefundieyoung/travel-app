import { Link } from "react-router-dom";

import { routes } from "~/app/types/enums"

import './index.css'

const HeaderLogo = () => {
  return (
    <Link data-test-id="header-logo" to={routes.ROOT} className="header__logo">
      Travel App
    </Link>
  )
}

export { HeaderLogo }