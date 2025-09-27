import "./hsectiontwelve.scss";
import image from "../../../../assets/twelveimg.svg";
export default function HsectionTwelve() {
  return (
    <div className="hsectionTwelve-outer-container">
      <div className="hsectionTwelve-inner-container">
        <div className="twelve-content">
          <div className="twelve-heading">
            <h3 className="heading">Effortless Deal Sharing</h3>
          </div>
          <div className="twelve-text">
            <p className="text">
              Instantly share deal details of specific LOIs so authorized third
              parties can view them in real-time and stay informed about the
              deal status through a secure link. This ensures that everyone
              stays informed while your data remains protected. Collaborate with
              others in a secure, yet transparent way.
            </p>
          </div>
        </div>
        <div className="twelve-img-container">
          <img alt="twelve-bannner" src={image} />
        </div>
      </div>
    </div>
  );
}
