import Card from "../../../../Components/sectionFourCards/Card";
import "./hsectionFour.scss";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function HsectionFour() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);
  return (
    <div className="hsectionFour-outer-container" id="testimonials">
      <div className="hsectionFour-inner-container">
        <div className="svg-1" style={{display:'none'}}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="68"
            height="64"
            viewBox="0 0 68 64"
            fill="none"
          >
            <rect width="67.7034" height="63.815" rx="4" fill="#E5F1FF" />
            <path d="M20.2753 31.2841C19.6895 31.8699 19.6895 32.8196 20.2753 33.4054L29.8212 42.9513C30.407 43.5371 31.3568 43.5371 31.9425 42.9513C32.5283 42.3655 32.5283 41.4158 31.9425 40.83L23.4573 32.3447L31.9425 23.8594C32.5283 23.2737 32.5283 22.3239 31.9425 21.7381C31.3568 21.1523 30.407 21.1523 29.8212 21.7381L20.2753 31.2841ZM45.4495 33.8447C46.2779 33.8447 46.9495 33.1732 46.9495 32.3447C46.9495 31.5163 46.2779 30.8447 45.4495 30.8447V32.3447V33.8447ZM21.3359 32.3447V33.8447H45.4495V32.3447V30.8447H21.3359V32.3447Z" fill="#464646"/>
          </svg>
        </div>
        <div className="svg-2" style={{display:'none'}}>
          <svg xmlns="http://www.w3.org/2000/svg" width="68" height="64" viewBox="0 0 68 64" fill="none">
          <rect x="0.296875" width="67.7034" height="63.815" rx="4" fill="#E5F1FF"/>
          <path d="M21.6328 30.8447C20.8044 30.8447 20.1328 31.5163 20.1328 32.3447C20.1328 33.1732 20.8044 33.8447 21.6328 33.8447V32.3447V30.8447ZM46.807 33.4054C47.3928 32.8196 47.3928 31.8699 46.807 31.2841L37.2611 21.7381C36.6753 21.1523 35.7255 21.1523 35.1398 21.7381C34.554 22.3239 34.554 23.2737 35.1398 23.8594L43.625 32.3447L35.1398 40.83C34.554 41.4158 34.554 42.3655 35.1398 42.9513C35.7255 43.5371 36.6753 43.5371 37.2611 42.9513L46.807 33.4054ZM21.6328 32.3447V33.8447H45.7464V32.3447V30.8447H21.6328V32.3447Z" fill="#464646"/>
          </svg>
        </div>
        <div className="top-heading">
          <h3 className="heading">
            What Users think about <b>APDT™</b>
          </h3>
        </div>
        <div>
          <div className="bottom-cards-container">
            <Card
              customerComment="Manually copy pasting terms from each LOI into spreadsheets takes me anywhere from 15-20 minutes per document. Multiple LOIs adds up to hours wasted every week on. With APDT I’ve eliminated a ton of admin time that I could now spend hunting new opportunities and making connections."
              customerName="Trip russ"
              customerOrganization="90Ten"
            />
            <Card
              customerComment="Keeping up with evolving deal terms across multiple deals used to mean shuffling between LOI versions, manually comparing them side-by-side and copy-pasting updated details into spreadsheets to track changes. I actually feel like I’ve got an edge against  senior brokers doing everything “old school”."
              customerName="Oliver Steinberg"
              customerOrganization="The Retail Connection"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
