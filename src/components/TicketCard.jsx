import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "./TicketCard.css";

export default function TicketCard({ ticket }) {
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  return (
    <div className="ticket-card">
      <img src={ticket.image} alt={ticket.title} />
      <h3>{ticket.title}</h3>
      <p>${ticket.price}</p>
      <div className="buttons">
        <button onClick={() => addToWishlist(ticket)}>💖 Wishlist</button>
        <button onClick={() => addToCart(ticket)}>🛒 Cart</button>
      </div>
    </div>
  );
}
