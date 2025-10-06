import { useWishlist } from "../context/WishlistContext";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <div className="wishlist">
      <h1>Your Wishlist</h1>
      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        wishlist.map((item) => (
          <div key={item.id} className="wishlist-item">
            <img src={item.image} alt={item.title} width={100} />
            <h3>{item.title}</h3>
            <button onClick={() => removeFromWishlist(item.id)}>❌ Remove</button>
          </div>
        ))
      )}
    </div>
  );
}
