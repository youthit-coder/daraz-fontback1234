function Header({ cartCount, setShowCart }) {
  return (
    <header className="header">
      <h2>Men Store</h2>
      <button onClick={() => setShowCart(true)}>
        🛒 Cart ({cartCount})
      </button>
    </header>
  );
}

export default Header;