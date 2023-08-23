"use client";

import Modal from "@/components/Modal/Modal";
import NewRequestForm from "@/components/NewRequestForm/NewRequestForm";
import Request from "@/components/Request/Request";
import { ExistingRequest } from "@/types/requests";
import Link from "next/link";
import { useState } from "react";
import { Filter } from "../../icons/Filter";
import { Menu } from "../../icons/Menu";
import { SwmIconsOutlineChevronDownSmall } from "../../icons/SwmIconsOutlineChevronDownSmall";
import { SwmIconsOutlineSearch } from "../../icons/SwmIconsOutlineSearch";
import "./style.css";

export default function PendingRequests() {
  const [isModalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const data: ExistingRequest = {
    title: "Coast-to-coast transport",
    description:
      "We need a reliable transportation system from one coast to the other. Every time I need to visit family on the other side of the island it takes FOREVER…",
    category: "Transportation",
    priority: "High",
    anonymous: false,
    created_at: "2023-08-20T00:00:00.000Z",
    user_id: "5fd5b2ca-a864-446b-89f2-924bade3510b",
    id: "5fd5b2ca-a864-446b-89f2-sdsss",
    upvotes: 133,
    comments: [],
  };

  return (
    <div className="pending-requests">
      <div className="div-2">
        <Link className="recent" href="#">
          <div className="selected-state" />
          <div className="text-wrapper-15">Recent</div>
        </Link>
        <Link className="text-wrapper-16" href="#">
          Trending
        </Link>
        <Link className="text-wrapper-17" href="#">
          Editable
        </Link>
        <Link className="text-wrapper-18" href="#">
          Restricted
        </Link>
        <Menu className="menu-instance" />
        <div className="request-dropdown-container">
          <select className="request-dropdown">
            <option value="pending">Pending Requests</option>
            <option value="completed">Completed Requests</option>
            <option value="archived">Archived Requests</option>
          </select>
          <SwmIconsOutlineChevronDownSmall className="swm-icons-outline-chevron-down-small" />
        </div>
        <Link href="#">
          <Filter className="filter-instance" />
        </Link>
        <Link href="#">
          <SwmIconsOutlineSearch className="search" />
        </Link>
        {/* Requests */}
        <div className="overlap">
          <Request request={data} />
        </div>
        <button className="make-a-request" onClick={handleOpenModal}>
          <div className="text-wrapper-20">Make a request</div>
        </button>
        {/* Make a request */}
        <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
          <NewRequestForm />
        </Modal>
      </div>
    </div>
  );
}
