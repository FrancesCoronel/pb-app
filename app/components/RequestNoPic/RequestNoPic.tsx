import Image from "next/image";
import { Flyout1 } from "../../icons/Flyout1";
import { SwmIconsOutlineArrowUpSmall3 } from "../../icons/SwmIconsOutlineArrowUpSmall3";
import { SwmIconsOutlineMessageCircle3 } from "../../icons/SwmIconsOutlineMessageCircle3";
import "./style.css";

interface Props {
  className: string;
  text: string;
}

const RequestNoPic = ({
  className,
  text = "3 min • Transportation",
}: Props) => {
  return (
    <div className={`request-no-pic ${className}`}>
      <div className="group">
        <div className="frame-6">
          <div className="text-wrapper-5">Coast-to-coast transport</div>
          <div className="frame-7">
            <div className="text-wrapper-6">High</div>
          </div>
        </div>
        <p className="text-wrapper-7">
          We need a reliable transportation system from one coast to the other.
          Every time I need to visit family on the other side of the island it
          takes FOREVER…
        </p>
        <Flyout1 className="swm-icons-outline-menu-horizontal-3" />
        <div className="frame-8">
          <Image
            className="SWM-icons-outline-2"
            alt="Mask group"
            src="/img/mask-group-1.png"
          />
          <div className="frame-9">
            <div className="text-wrapper-8">Beatrice F.</div>
            <div className="element-min-transportation">{text}</div>I
          </div>
        </div>
      </div>
      <div className="frame-10">
        <SwmIconsOutlineMessageCircle3 className="SWM-icons-outline-2" />
        <div className="text-wrapper-9">24 comments</div>
      </div>
      <div className="frame-11">
        <SwmIconsOutlineArrowUpSmall3 className="SWM-icons-outline-2" />
        <div className="text-wrapper-9">133 upvotes</div>
      </div>
    </div>
  );
};

export default RequestNoPic;
