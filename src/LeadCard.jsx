import React, { useOptimistic, useState, useTransition } from "react";

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "8px",
  padding: "16px",
  maxWidth: "320px",
  margin: "12px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
};
const buttonStyle = {
  marginTop: "12px",
  padding: "8px 12px",
  backgroundColor: "#007BFF",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
};

const LeadCard = ({ lead }) => {
  const [isPending, startTransition] = useTransition();

  const [optimisticStatus, setOptimisticStatus] = useOptimistic(
    lead.status,
    (currentStatus, nextStatus) => nextStatus,
  );

  const handleQualify = () => {
    if (optimisticStatus === "qualified") return;

    startTransition(async () => {
      setOptimisticStatus("qualified");
      await new Promise((resolve) => setTimeout(resolve, 1500));

      try {
        const res = await fetch(`/api/leads/${lead.id}/qualify`, {
          method: "POST",
        });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(
            body.error ?? `Failed to qualify lead (${res.status})`,
          );
        }
      } catch (err) {
        console.log(err);
      }
    });
  };

  return (
    <div style={cardStyle}>
      <h3>{lead.name}</h3>
      <p>
        <strong>Email:</strong> {lead.email}
      </p>
      <p>
        <strong>Status:</strong>{" "}
        <span
          style={{
            color: optimisticStatus === "qualified" ? "green" : "orange",
            fontWeight: "bold",
          }}
        >
          {optimisticStatus}
        </span>
      </p>
      <p>
        <strong>Score:</strong> {lead.score}
      </p>

      <button
        disabled={isPending || optimisticStatus === "qualified"} // isPending replaces isLoading
        style={{
          cursor:
            isPending || optimisticStatus === "qualified"
              ? "not-allowed"
              : "pointer",
          ...buttonStyle,
        }}
        onClick={handleQualify}
      >
        {isPending
          ? "Updating..."
          : optimisticStatus === "qualified"
            ? "Qualified"
            : "Mark as Qualified"}
      </button>
    </div>
  );
};
export default LeadCard;
