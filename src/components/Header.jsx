import style from "./Navbar.module.css";
import { FaKey } from "react-icons/fa6";

const Header = () => {
  return (
    <>
      <header className={style.header}>
        <div className={style.logo}>
          <FaKey className={style.icon} />
          <span className={style.head}> Vaultly </span>
        </div>

        <nav className={style.Navlist}>
          <li className={style.list}>
            {" "}
            <a href="" className={style.link}>
              {" "}
              Generator
            </a>{" "}
          </li>
          <li className={style.list}>
            {" "}
            <a href="" className={style.link}>
              {" "}
              Features
            </a>{" "}
          </li>
          <li className={style.list}>
            {" "}
            <a href="" className={style.link}>
              {" "}
              Tips
            </a>{" "}
          </li>
        </nav>
      </header>
    </>
  );
};

export default Header;
