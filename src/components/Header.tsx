import nailsBgImg from "../assets/nails.jpg";
import floralBg from "../assets/floralBgTrasparent.png";
import DefaultButton from "./DefaultButton";

export default function Header() {
  return (
    <div className="header">
      <div className="header_left">
        <div className="header_cta">
          <h2>
            Il nostro
            <br /> salone per le <br /> unghie
          </h2>
          <DefaultButton btnText={"Vedi Listino"} />
        </div>
      </div>
      <div className="header_middle">
        <picture>
          <img src={nailsBgImg} alt="Nails" loading="eager" decoding="sync" fetchPriority="high" draggable={false} />
        </picture>
      </div>
      <div className="header_right">
        <ul className="header_navbar">
          <li>Listino</li>
          <li>Galleria</li>
          <li>Contatti</li>
        </ul>
        <div className="header_artist">
          <h6>Nail Artist:</h6>
          <h5>Andrea Cernat</h5>
        </div>
        {/* <div className="">
          <picture>
            <img
              src={floralBg}
              alt="Floral background"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              draggable={false}
              className="floral_bg"
            />
          </picture>
        </div> */}
      </div>
    </div>
  );
}
