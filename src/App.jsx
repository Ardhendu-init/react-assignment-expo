import { useState } from "react";
import LeadCard from "./LeadCard.jsx";

const INITIAL_LEADS = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    status: "new",
    score: 87,
  },
  {
    id: 2,
    name: "Bob Martinez",
    email: "bob@example.com",
    status: "contacted",
    score: 34,
  },
  {
    id: 3,
    name: "Carol White",
    email: "carol@example.com",
    status: "qualified",
    score: 95,
  },
];

export default function App() {
  const [leads, setLeads] = useState(INITIAL_LEADS);

  return (
    <div style={{ padding: 48 }}>
      <h1
        style={{
          marginBottom: 8,
          fontSize: 22,
          fontWeight: 700,
          color: "#1a202c",
        }}
      >
        Lead Manager
      </h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} />
        ))}
      </div>
    </div>
  );
}
