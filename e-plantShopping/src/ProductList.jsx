import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice.jsx';
import CartItem from './CartItem.jsx';
import './ProductList.css';

// Thumbnails are stored in public/images
const img = (file) => `${import.meta.env.BASE_URL}images/${file}.svg`;

// Three categories with six unique houseplants each
const plantCategories = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', cost: 15, image: img('snake-plant') },
      { name: 'Spider Plant', cost: 12, image: img('spider-plant') },
      { name: 'Peace Lily', cost: 18, image: img('peace-lily') },
      { name: 'Boston Fern', cost: 20, image: img('boston-fern') },
      { name: 'Rubber Plant', cost: 17, image: img('rubber-plant') },
      { name: 'Areca Palm', cost: 25, image: img('areca-palm') },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', cost: 14, image: img('lavender') },
      { name: 'Jasmine', cost: 16, image: img('jasmine') },
      { name: 'Rosemary', cost: 11, image: img('rosemary') },
      { name: 'Mint', cost: 9, image: img('mint') },
      { name: 'Lemon Balm', cost: 10, image: img('lemon-balm') },
      { name: 'Scented Geranium', cost: 13, image: img('scented-geranium') },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      { name: 'Aloe Vera', cost: 14, image: img('aloe-vera') },
      { name: 'ZZ Plant', cost: 22, image: img('zz-plant') },
      { name: 'Pothos', cost: 11, image: img('pothos') },
      { name: 'Jade Plant', cost: 15, image: img('jade-plant') },
      { name: 'Cast Iron Plant', cost: 24, image: img('cast-iron-plant') },
      { name: 'Echeveria', cost: 8, image: img('echeveria') },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // Number shown on the cart icon
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  // A plant's button stays disabled while that plant is in the cart
  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div>
      <nav className="navbar">
        <div className="brand">
          <h2>Paradise Nursery</h2>
          <p>Where Green Meets Serenity</p>
        </div>
        <div className="nav-links">
          <button onClick={onHomeClick}>Home</button>
          <button onClick={() => setShowCart(false)}>Plants</button>
          <button className="cart-link" onClick={() => setShowCart(true)}>
            <span className="cart-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M1 1h4l3 13h11l3-9H6" />
              </svg>
              <span className="cart-count">{totalItems}</span>
            </span>
            Cart
          </button>
        </div>
      </nav>

      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        <main className="product-page">
          {plantCategories.map((group) => (
            <section key={group.category}>
              <h2 className="category-title">{group.category}</h2>
              <div className="product-grid">
                {group.plants.map((plant) => (
                  <div className="product-card" key={plant.name}>
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p className="product-price">${plant.cost}</p>
                    <button
                      onClick={() => handleAddToCart(plant)}
                      disabled={isInCart(plant.name)}
                    >
                      {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </main>
      )}
    </div>
  );
}

export default ProductList;
