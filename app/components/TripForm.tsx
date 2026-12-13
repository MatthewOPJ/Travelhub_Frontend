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

        <form>
            <div>
            <label htmlFor="title">Titre du voyage</label>
            <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            </div>

            <div>
            <label htmlFor="description">Description</label>
            <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            </div>

            <div>
            <label htmlFor="startDate">Date de début</label>
            <input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
            />
            </div>

            <div>
            <label htmlFor="endDate">Date de fin</label>
            <input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
            />
            </div>
        </form>
    </div>
  );
}