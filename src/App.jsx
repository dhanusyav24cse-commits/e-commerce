import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import ProductDetails from "./ProductDetails";
import cart from "./cart";

function Home() {
  const foods = [
    {
      id: 1,
      name: "Tea",
      price: 20,
      image:
        "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400",
    },
    {
      id: 2,
      name: "Coffee",
      price: 30,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
    },
    {
      id: 3,
      name: "Cake",
      price: 80,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    },
    {
      id: 4,
      name: "Burger",
      price: 120,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    },
    {
      id: 5,
      name: "Pizza",
      price: 250,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
    },
    {
      id: 6,
      name: "Chicken Briyani",
      price: 180,
      image:
        "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=400",
    },
    {
      id: 7,
      name: "Veg Noodles",
      price: 110,
      image:
        "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400",
    },
    {
      id: 8,
      name: "Chicken Briyani",
      price: 180,
      image:
        "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=400",
    },
    {
      id: 9,
      name: "Chicken Rice",
      price: 150,
      image:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400",
    },
    {
      id: 10,
      name: "French Fries",
      price: 90,
      image:
        "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400",
    },
    {
    id: 11,
  name: "Black Forest Cake",
  price: 120,
  image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
},
{
  id: 12,
  name: "Puffs",
  price: 25,
  image: "https://images.pexels.com/photos/209206/pexels-photo-209206.jpeg",
},
{
  id: 13,
  name: "Cookies",
  price: 50,
  image: "https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg",
},
{
  id: 14,
  name: "Cup Cake",
  price: 60,
  image: "https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg",
},
{
  id: 15,
  name: "Veg Puff",
  price: 20,
  image: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
}
   
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <h2>🍴 Dhanusya Restaurant</h2>

        <ul>
          <li>Home</li>
          <li>Menu</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>

      <div className="hero">
        <h1>Welcome To Dhanushya Vadivel Restaurant</h1>
        <p>Fresh Food • Fast Delivery • Best Quality</p>
      </div>

      <h2 className="menu-title">Our Menu</h2>

      <div className="food-container">
        {foods.map((food) => (
          <Link
            key={food.id}
            to={`/product/${food.id}`}
            style={{ textDecoration: "none" }}
          >
            <div className="food-card">
              <img src={food.image} alt={food.name} />

              <h3>{food.name}</h3>

              <p className="price">₹{food.price}</p>

              <button>Add To Cart</button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetails />} />
    </Routes>
  );
}

export default App;