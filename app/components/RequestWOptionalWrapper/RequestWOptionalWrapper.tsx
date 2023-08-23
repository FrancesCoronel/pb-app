/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import { Flyout1 } from "../../icons/Flyout1";
import { SwmIconsOutlineArrowUpSmall3 } from "../../icons/SwmIconsOutlineArrowUpSmall3";
import { SwmIconsOutlineMessageCircle3 } from "../../icons/SwmIconsOutlineMessageCircle3";
import "./style.css";

export const RequestWOptionalWrapper = ({
  className,
  text = "2 days • Leisure",
  text1 = "24 comments",
  text2 = "133 upvotes",
}) => {
  return (
    <div className={`request-w-optional-wrapper ${className}`}>
      <div className="frame-12">
        <p className="text-wrapper-10">Better care of our recreation facilities</p>
        <div className="frame-13">
          <div className="text-wrapper-11">Low</div>
        </div>
      </div>
      <p className="text-wrapper-12">
        The fields are pretty run down where my kids like to play soccer. They keep complaining about the amount of…
      </p>
      <div className="frame-wrapper">
        <div className="frame-14">
          <div className="text-wrapper-13">Anonymous resident</div>
          <div className="element-days-leisure">{text}</div>
        </div>
      </div>
      <img className="img" alt="Rectangle" src="/img/rectangle-36.png" />
      <Flyout1 className="flyout-2" />
      <div className="frame-15">
        <SwmIconsOutlineMessageCircle3 className="SWM-icons-outline-3" />
        <div className="text-wrapper-14">{text1}</div>
      </div>
      <div className="frame-16">
        <SwmIconsOutlineArrowUpSmall3 className="SWM-icons-outline-3" />
        <div className="text-wrapper-14">{text2}</div>
      </div>
    </div>
  );
};

RequestWOptionalWrapper.propTypes = {
  text: PropTypes.string,
  text1: PropTypes.string,
  text2: PropTypes.string,
};
