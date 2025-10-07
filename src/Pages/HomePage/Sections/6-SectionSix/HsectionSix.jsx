import "./hsectionsix.scss";
export default function HsectionSix() {
  return (
    <div className="hsectionSix-outer-container" id="solutions">
      <div className="hsectionSix-inner-container">
        <div className="sectionsix-heading">
          <h3 className="heading">
            <b>APDT™</b> Solution Highlights
          </h3>
        </div>
        <div className="sectionsix-bottom">
          <div className="bottom-left">
            <div className="email-bannner">
              <p className="banner-text">Cc: assistant@<span style={{fontStyle:'italic',fontWeight:'400'}}>mycompany</span>.com</p>
            </div>
          </div>
          <div className="bottom-right">
                <div className="bottom-heading">
                    <h4 className="heading">
                        Seamless LOI Capture
                    </h4>
                </div>
                <div className="bottom-text">
                    <p className="text">
                        Simply cc your new APDT™ deal tracking assistant on any email – sending an LOI, replying with a revision, or receiving one – and it instantly keeps track of the deal for you.
                    </p>
                </div>
          </div>
        </div>
      </div>
    </div>
  );
}
