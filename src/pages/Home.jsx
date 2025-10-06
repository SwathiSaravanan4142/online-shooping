import { useEffect, useState } from "react";
import { getTickets } from "../api/ticketsApi";
import TicketCard from "../components/TicketCard";
import "./Home.css";

export default function Home() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await getTickets();
      setTickets(data);
    })();
  }, []);

  return (
    <div className="home">
      <h1>Available Products</h1>
      <div className="ticket-list">
        {tickets.map((t) => (
          <TicketCard key={t.id} ticket={t} />
        ))}
      </div>
    </div>
  );
}
