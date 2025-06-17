import heartSvg from "~/assets/images/heart.svg";
import './index.css';

const AppFooter = () => {
  return (
    <footer className="footer">
      <span className="footer__text">
        © 2025, from
        <a className="footer__link" href="https://binary-studio.com">
          binary studio
        </a>
        with
        <img className="footer__icon" src={heartSvg} alt="heart" />
      </span>
    </footer>
  )
}

export { AppFooter }