import ProductCard from "../ProductCard";
import shoe1 from "../../assets/images/shoe1.jpg";

const products = [
  { id: 1, name: "Men Shirt", price: 1200, img: shoe1 },
  { id: 2, name: "Men Shirt", price: 1200, img: shoe1 },
  { id: 3, name: "Men Shirt", price: 1200, img: shoe1 },
];

function Home({ cart, setCart }) {
  return (
    <div className="products">
      {products.map((item) => (
        <ProductCard
          key={item.id}
          item={item}
          cart={cart}
          setCart={setCart}
        />
      ))}
    </div>
  );
}

export default Home;