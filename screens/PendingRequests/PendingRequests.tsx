"use client";

import Modal from "@/components/Modal/Modal";
import NewRequestForm from "@/components/NewRequestForm/NewRequestForm";
import Request from "@/components/Request/Request";
import { ExistingRequest } from "@/types/requests";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Filter } from "../../icons/Filter";
import { Menu } from "../../icons/Menu";
import { SwmIconsOutlineChevronDownSmall } from "../../icons/SwmIconsOutlineChevronDownSmall";
import { SwmIconsOutlineSearch } from "../../icons/SwmIconsOutlineSearch";
import "./style.css";
import { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

interface Props {
  user: User;
}

export default function PendingRequests(props: Props) {
  const [isModalOpen, setModalOpen] = useState(false);
  const [requests, setRequests] = useState<ExistingRequest[]>([]);

  async function loadRequests() {
    const { data, error } = await supabase
      .from("requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return [];
    } else {
      setRequests(data);
    }
  }

  useEffect(() => {
    loadRequests();
  }, []);

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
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
          {requests.map((request) => (
            <Request request={request} key={request.id} />
          ))}
        </div>
        <button className="make-a-request" onClick={handleOpenModal}>
          <div className="text-wrapper-20">Make a request</div>
        </button>
        {/* Make a request */}
        <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
          <NewRequestForm user={props.user} />
        </Modal>
      </div>
    </div>
  );
}
