"use client";

import { useState } from "react";

export default function TripForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [status, setStatus] = useState("draft");

  return (
    <div>
      <h2>Créer un voyage</h2>
    </div>
  );
}