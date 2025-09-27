import "./hsectioneleven.scss";

import image from "../../../../assets/elevenimg.svg";

export default function HsectionEleven() {
  return (
    <div className="hsectionEleven-outer-container">
      <div className="hsectionEleven-inner-container">
        <div className="eleven-content">
          <div className="eleven-heading">
            <h3 className="heading">
              Track every Change, Keep the Big Picture
            </h3>
          </div>
          <div className="eleven-text">
            <p className="text">
              APDT™ automatically groups all LOIs for the same project and
              tenant, sorted in reverse chronological order so the latest
              version is always on top. As negotiations evolve, revised values
              are shown in red - making it easy to spot changes. While you
              manage the details, APDT™ ensures you never lose sight of the
              whole deal.
            </p>
          </div>
        </div>
        <div className="eleven-img-container">
          <img alt="eleven-bannner" src={image} />
        </div>
      </div>
    </div>
  );
}
