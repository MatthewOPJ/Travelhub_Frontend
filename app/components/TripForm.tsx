"use client";

import { useState } from "react";

export default function TripForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [status, setStatus] = useState("draft");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  console.log({
    title,
    description,
    start_date: startDate,
    end_date: endDate,
    status,
  });
}

  return (
    <div>
        <h2>Créer un voyage</h2>

        <form onSubmit={handleSubmit}>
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
            <div>
            <label htmlFor="status">Statut du voyage</label>

            <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
            >
                <option value="draft">Brouillon</option>
                <option value="planned">Planifié</option>
                <option value="ongoing">En cours</option>
                <option value="completed">Terminé</option>
                <option value="cancelled">Annulé</option>
            </select>
            </div>
            <button type="submit">
                Créer le voyage
            </button>
        </form>
    </div>
    
  );
}