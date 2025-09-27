import "./hsectionine.scss";

import image from "../../../../assets/nineimg.svg";

export default function HsectionNine() {
  return (
    <div className="hsectionNine-outer-container">
      <div className="hsectionNine-inner-container">
        <div className="nine-content">
          <div className="nine-heading">
            <h3 className="heading">Stay on Top of Your Deals</h3>
          </div>
          <div className="nine-text">
            <p className="text">
              Check in with your APDT™ Deal Tracking assistant daily to see the
              status of your deals and which LOIs need your attention. Organize
              LOIs effortlessly and customize your view to match your workflow
              and preferences.
            </p>
          </div>
        </div>
        <div className="nine-img-container">
          <img alt="nine-bannner" src={image} />
        </div>
      </div>
    </div>
  );
}
