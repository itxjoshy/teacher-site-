import "./styles/header.css";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <div className="hdr-con">
        <Link to={"/"}>
          <div className="logo">Teacheroo</div>
        </Link>

        <div className="navlinks">
          <nav>
            <ul>
              <li>
                <a href="">contact us</a>
              </li>
              <li>
                <Link to={"/teacher-reg"}>Become a Tutor</Link>
              </li>
              <li>
                <Link to={"/auth"}>Login</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};
export default Header;
