import React from "react";
import { Filter } from "../../icons/Filter";
import { Menu } from "../../icons/Menu";
import { SwmIconsOutlineChevronDownSmall } from "../../icons/SwmIconsOutlineChevronDownSmall";
import { SwmIconsOutlineSearch } from "../../icons/SwmIconsOutlineSearch";
import "./style.css";
import RequestWOptional from "@/app/components/RequestWOptional/RequestWOptional";
import { SwmIconsOutline } from "@/app/components/SwmIconsOutline/SwmIconsOutline";
import { SwmIconsOutlineWrapper } from "@/app/components/SwmIconsOutlineWrapper/SwmIconsOutlineWrapper";
import { RequestNoPic } from "@/app/components/RequestNoPic/RequestNoPic";
import { RequestWOptionalWrapper } from "@/app/components/RequestWOptionalWrapper/RequestWOptionalWrapper";

export const PendingRequests = () => {
  return (
    <div className="pending-requests">
      <div className="div-2">
        <div className="recent">
          <div className="selected-state" />
          <div className="text-wrapper-15">Recent</div>
        </div>
        <div className="text-wrapper-16">Trending</div>
        <div className="text-wrapper-17">Editable</div>
        <div className="text-wrapper-18">Restricted</div>
        <div className="request-dropdown">
          <div className="text-wrapper-19">Pending requests</div>
          <SwmIconsOutlineChevronDownSmall className="swm-icons-outline-chevron-down-small" />
        </div>
        <SwmIconsOutlineSearch className="search" />
        <div className="overlap-group">
          <RequestWOptional
            className="design-component-instance-node"
            icon={<SwmIconsOutline />}
            override={<SwmIconsOutlineWrapper />}
            text="11 comments"
            text1="41 upvotes"
          />
          <div className="make-a-request">
            <div className="text-wrapper-20">Make a request</div>
          </div>
        </div>
        <Filter className="filter-instance" />
        <Menu className="menu-instance" />
        <div className="overlap">
          <RequestNoPic
            className="design-component-instance-node"
            text="5 days • Transportation"
          />
          <RequestWOptionalWrapper
            className="request-w-optional-pic-private"
            text="6 days • Leisure"
            text1="18 comments"
            text2="62 upvotes"
          />
        </div>
      </div>
    </div>
  );
};
