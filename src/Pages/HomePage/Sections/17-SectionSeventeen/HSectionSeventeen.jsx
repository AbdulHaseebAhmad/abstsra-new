import "./hsectionSeventeen.scss";
import footerlogo from "../../../../assets/footerlogo.svg"
import cdetails from "../../../../assets/nameaddr.svg"
import pdetails from "../../../../assets/phonemail.svg"
import linkedIn from "../../../../assets/in.svg"
export default function HsectionSeventeen() {
  return (
    <div className="footer-outter">
        <div className="footer-inner">
            <div className="left-div">
                <img src={footerlogo} alt='logo' className="logo"/>
                <div className="content">
                    <p className="text1">By <span className="span1">Abstra™ Company</span></p>
                    <a  href="https://abstracompany.com" style={{textDecoration:'none'}} className="email" >abstracompany.com</a>
                </div>
            </div>
            <div className="center-div">
                <p className="contact">Contact</p>
                <img src={pdetails} alt='cdetails'/>
                <img src={cdetails} alt='cdetails'/>
            </div>
            <div className="right-div">
                <button className="button">
                    <p>Go to Top</p>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="29" viewBox="0 0 24 29" fill="none">
                    <path d="M10.5 27.5C10.5 28.3284 11.1716 29 12 29C12.8284 29 13.5 28.3284 13.5 27.5L12 27.5L10.5 27.5ZM13.0607 0.439341C12.4749 -0.146446 11.5251 -0.146446 10.9393 0.439341L1.3934 9.98528C0.807611 10.5711 0.807611 11.5208 1.3934 12.1066C1.97918 12.6924 2.92893 12.6924 3.51472 12.1066L12 3.62132L20.4853 12.1066C21.0711 12.6924 22.0208 12.6924 22.6066 12.1066C23.1924 11.5208 23.1924 10.5711 22.6066 9.98528L13.0607 0.439341ZM12 27.5L13.5 27.5L13.5 1.5L12 1.5L10.5 1.5L10.5 27.5L12 27.5Z" fill="#FAD47F"/>
                    </svg>
                </button>
                <div className="links">
                    <img src={linkedIn} alt=""/>
                    <a href="https://abstracompany.com/pages/privacy_policy.html">Privacy Policy</a>
                    <a href="https://abstracompany.com/pages/terms_conditions.html" >Terms of use</a>

                </div>
            </div>
        </div>
    </div>
  )
}
