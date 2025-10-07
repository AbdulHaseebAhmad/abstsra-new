import "./navbar.scss";
import headerlogo from "../../assets/headerlogo.png";
import { FaBars } from "react-icons/fa";
import { Link  } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="nav-outer-container">
      <div className="nav-inner-container">
        <div className="nav-logo-container">
          <img src={headerlogo} alt="header-logo" className="nav-logo" />
        </div>
        <div className="nav-link-container">
          <div className="link">
            <Link to={"/home"} className="text-[#545454] font-poppins no-underline">
              Home
            </Link>
          </div>
          <div className="link">
            <Link to="/home#testimonials" className="text-[#545454] font-poppins no-underline ">
              Testimonials
            </Link>
          </div>
          <div className="link">
            <Link to={"/home#solutions"} className="text-[#545454] font-poppins no-underline">
              Solution
            </Link>
          </div>
          <div className="link">
            <Link to={"/home#contact"} className="text-[#545454] font-poppins no-underline">
              Contact
            </Link>
          </div>
        </div>

        <div className="nav-hamburger-container">
          <FaBars size={24} />
        </div>
      </div>
    </div>
  );
}
