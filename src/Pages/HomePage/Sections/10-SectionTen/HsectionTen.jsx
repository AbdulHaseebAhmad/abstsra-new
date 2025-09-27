import "./hsectionten.scss";
import image from "../../../../assets/tenimg.svg";

export default function HsectionTen() {
  return (
    <div className="hsectionTen-outer-container">
      <div className="hsectionTen-inner-container">
        <div className="ten-content">
          <div className="ten-heading">
            <h3 className="heading">Smart Split-screen View</h3>
          </div>
          <div className="ten-text">
            <p className="text">
              Open any LOI side by side with its auto-abstracted values
              -document on the left, key terms on the right. Click any field on
              the right to instantly see its source in the LOI, giving you full
              transparency and confidence.
            </p>
          </div>
        </div>
        <div className="ten-img-container">
          <img alt="ten-bannner" src={image} />
        </div>
      </div>
    </div>
  );
}
