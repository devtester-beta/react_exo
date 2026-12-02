import { useEffect, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState("idle");

  function getStatusMessage(status) {
    switch (status) {
      case "idle":
        return "prêt à charger";
      case "loading":
        return "Chargement en cours...";
      case "success":
        return "Chargement terminé";
      default:
        return "statut inconnu";
    }
  }

  useEffect(() => {
    let timer;

    if (status === "loading") {
      timer = setTimeout(() => {
        setStatus("success");
      }, 3000);
    }

    return () => {
      clearTimeout(timer);
    };
  }, [status]);

  return (
    <div>
      <h1>Count : {count}</h1>
      <div>
        <button
          disabled={status !== "idle"}
          onClick={() => setStatus("loading")}
        >
          {getStatusMessage(status)}
        </button>
        <button
          disabled={status === "idle"}
          onClick={() => setStatus("idle")}
        >
          {status === "loading" ? "Annuler" : "Reset"}
        </button>
      </div>
      <div>
        <button type="button" onClick={() => setCount((prev) => prev + 1)}>
          Incrementer
        </button>

        <button
          type="button"
          onClick={() => setCount((prev) => (prev > 0 ? prev - 1 : prev))}
        >
          Decrementer
        </button>
      </div>
    </div>
  );
}
