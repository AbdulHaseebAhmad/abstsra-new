import "./hsectioneight.scss";
import image from "../../../../assets/eightimg.svg";
export default function HsectionEight() {
  return (
    <div className="hsectioneight-outer-container">
      <div className="hsectioneight-inner-container">
        <div className="eight-content">
          <div className="eight-heading">
            <h3 className="heading">Never Miss a Deal</h3>
          </div>
          <div className="eight-text">
            <p className="text">
              With APDT™, set reminders manually for each LOI or apply a default
              reminder across your pipeline - ensuring every deal stays on track
              and nothing slips through the cracks.
            </p>
          </div>
        </div>
        <div className="eight-img-container">
          <img alt="eight-bannner" src={image} />
        </div>
      </div>
    </div>
  );
}
