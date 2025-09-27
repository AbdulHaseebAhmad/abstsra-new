import "./hsectionseven.scss";
import image from "../../../../assets/sevenImg.svg";
export default function HsectionSeven() {
  return (
    <div className="hsectionSeven-outer-container">
      <div className="hsectionSeven-inner-container">
        <div className="seven-content">
          <div className="seven-heading">
            <h3 className="heading">Deal Tracking,  Redefined</h3>
          </div>
          <div className="seven-text">
            <p className="text">
              Deal-tracking as it meant to be. With APDT™, every LOI is
              automatically captured through the APDT™ deal tracking email
              assistant, abstracted, and neatly organized by status and date -
              giving you a single, clear view of your entire deal pipeline at a
              glance.
            </p>
          </div>
        </div>
        <div className="seven-img-container">
          <img alt="seven-bannner" src={image} />
        </div>
      </div>
    </div>
  );
}
