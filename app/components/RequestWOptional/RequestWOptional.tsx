import React from "react";
import { Flyout1 } from "../../icons/Flyout1";
import { SwmIconsOutlineArrowUpSmall3 } from "../../icons/SwmIconsOutlineArrowUpSmall3";
import { SwmIconsOutlineMessageCircle3 } from "../../icons/SwmIconsOutlineMessageCircle3";
import "./style.css";
import Image from "next/image";

interface Props {
  className: string;
  icon: React.JSX.Element;
  text: string;
  override: React.JSX.Element;
  text1: string;
}

const RequestWOptional = ({
  className,
  icon = <SwmIconsOutlineMessageCircle3 className="icon-instance-node" />,
  text = "24 comments",
  override = <SwmIconsOutlineArrowUpSmall3 className="icon-instance-node" />,
  text1 = "133 upvotes",
}: Props) => {
  return (
    <div className={`request-w-optional ${className}`}>
      <div className="frame">
        <p className="text-wrapper">Bike lane on 4th st.</p>
        <div className="div-wrapper">
          <div className="div">Medium</div>
        </div>
      </div>
      <p className="p">
        Now that traffic has really picked up, we could really use a bike lane
        on 4th st. It’s starting to get dangerous…
      </p>
      <div className="frame-2">
        <Image
          className="icon-instance-node"
          alt="Mask group"
          src="/img/mask-group-1.png"
        />
        <div className="frame-3">
          <div className="text-wrapper-2">Fernando H.</div>
          <div className="text-wrapper-3">1 week • Transportation</div>I
        </div>
      </div>
      <Image
        className="rectangle"
        alt="Rectangle"
        src="/img/posts/rectangle-36-1.png"
      />
      <Flyout1 className="flyout-1" />
      <div className="frame-4">
        {icon}
        <div className="text-wrapper-4">{text}</div>
      </div>
      <div className="frame-5">
        {override}
        <div className="text-wrapper-4">{text1}</div>
      </div>
    </div>
  );
};

export default RequestWOptional;
