import "./SectionFifteen.scss";
import image from "../../../../assets/s15.svg";

export default function SectionFifteen() {
  return (
    <div className="hsectionFifteen-outer-container">
      <div className="hsectionFifteen-inner-container">
        <div className="fifteen-content">
          <div className="fifteen-heading">
            <h3 className="heading">Which fields can APDT™ keep track of?</h3>
          </div>
          <div className="fifteen-text">
            <p className="text">
              APDT™ is tailored for the Retail, Office, and Industrial real estate sector as the world’s first AI application to summarize LOIs.
            </p>
            <p className="text">
                APDT™ auto-abstracts 30 key data points from an LOI.
            </p>
          </div>
        </div>
        <div className="fifteen-img-container">
          <img alt="fifteen-bannner" src={image} />
        </div>
      </div>
    </div>
  );
}
