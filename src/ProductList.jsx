import React, { useState, useEffect } from 'react';
import './ProductList.css';
import CartItem from './CartItem';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // Sincroniza el estado de botones si un artículo se elimina desde el carrito
  useEffect(() => {
    const updatedAdded = {};
    cartItems.forEach((item) => {
      updatedAdded[item.name] = true;
    });
    setAddedToCart(updatedAdded);
  }, [cartItems]);

  const plantsArray = [
    {
      category: 'Plantas Purificadoras de Aire',
      plants: [
        {
          name: 'Lengua de Suegra',
          image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=600&q=80',
          description: 'Produce oxígeno por la noche y filtra toxinas del aire.',
          cost: '$15',
        },
        {
          name: 'Cinta (Malamadre)',
          image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=600&q=80',
          description: 'Fácil de cuidar, ideal para purificar ambientes interiores.',
          cost: '$12',
        },
        {
          name: 'Lirio de la Paz',
          image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=600&q=80',
          description: 'Elimina esporas de moho y aporta elegantes flores blancas.',
          cost: '$18',
        },
        {
          name: 'Helecho de Boston',
          image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=600&q=80',
          description: 'Aumenta la humedad ambiental y refresca cualquier habitación.',
          cost: '$20',
        },
        {
          name: 'Ficus Elástica',
          image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80',
          description: 'Hojas brillantes y resistentes que absorben contaminantes.',
          cost: '$22',
        },
        {
          name: 'Potos Dorado',
          image: 'https://images.unsplash.com/photo-1596724878582-76f1a8fdc24f?auto=format&fit=crop&w=600&q=80',
          description: 'Planta colgante muy adaptable que prospera con poca luz.',
          cost: '$14',
        },
      ],
    },
    {
      category: 'Plantas Aromáticas',
      plants: [
        {
          name: 'Lavanda',
          image: 'https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?auto=format&fit=crop&w=600&q=80',
          description: 'Aroma relajante que ayuda a reducir el estrés y mejorar el sueño.',
          cost: '$16',
        },
        {
          name: 'Jazmín de Interior',
          image: 'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?auto=format&fit=crop&w=600&q=80',
          description: 'Perfuma el hogar con su fragancia dulce y floral.',
          cost: '$19',
        },
        {
          name: 'Romero',
          image: 'https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80',
          description: 'Aroma fresco ideal tanto para decorar como para cocinar.',
          cost: '$13',
        },
        {
          name: 'Menta Verde',
          image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=600&q=80',
          description: 'Fragancia revitalizante perfecta para infusiones frescas.',
          cost: '$11',
        },
        {
          name: 'Toronjil (Melisa)',
          image: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=600&q=80',
          description: 'Suave aroma cítrico con propiedades calmantes.',
          cost: '$14',
        },
        {
          name: 'Eucalipto Baby Blue',
          image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=80',
          description: 'Follaje plateado con aroma balsámico y refrescante.',
          cost: '$21',
        },
      ],
    },
    {
      category: 'Plantas de Bajo Mantenimiento',
      plants: [
        {
          name: 'Planta ZZ (Zamioculca)',
          image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&w=600&q=80',
          description: 'Tolera poca luz y riegos espaciados sin perder su brillo.',
          cost: '$24',
        },
        {
          name: 'Aloe Vera',
          image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=600&q=80',
          description: 'Suculenta resistente con gel natural calmante para la piel.',
          cost: '$14',
        },
        {
          name: 'Monstera Deliciosa',
          image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80',
          description: 'Hojas tropicales icónicas de crecimiento vigoroso.',
          cost: '$28',
        },
        {
          name: 'Suculenta Echeveria',
          image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=80',
          description: 'Compacta y decorativa, requiere muy poca agua.',
          cost: '$10',
        },
        {
          name: 'Cactus Barril Dorado',
          image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=600&q=80',
          description: 'Ideal para escritorios soleados con mínimo cuidado.',
          cost: '$12',
        },
        {
          name: 'Peperomia Sandia',
          image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=600&q=80',
          description: 'Hojas estampadas compactas perfectas para espacios pequeños.',
          cost: '$16',
        },
      ],
    },
  ];

  const calculateTotalQuantity = () => {
    return cartItems ? cartItems.reduce((total, item) => total + item.quantity, 0) : 0;
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    setShowCart(false);
    if (onHomeClick) {
      onHomeClick();
    }
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
    setAddedToCart((prevState) => ({
      ...prevState,
      [product.name]: true,
    }));
  };

  return (
    <div>
      <div className="navbar">
        <div className="tag">
          <div className="luxury">
            <img
              src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png"
              alt="Paradise Nursery Logo"
            />
            <a href="/" onClick={(e) => handleHomeClick(e)}>
              <div>
                <h3 style={{ color: 'white' }}>Paradise Nursery</h3>
                <i style={{ color: 'white' }}>Where Green Meets Serenity</i>
              </div>
            </a>
          </div>
        </div>

        <div className="ul">
          <div>
            <a href="#" onClick={(e) => handleHomeClick(e)}>
              Inicio
            </a>
          </div>
          <div>
            <a href="#" onClick={(e) => handlePlantsClick(e)}>
              Plantas
            </a>
          </div>
          <div>
            <a href="#" onClick={(e) => handleCartClick(e)}>
              <h1 className="cart">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 256 256"
                  id="IconChangeColor"
                  height="48"
                  width="48"
                >
                  <rect width="156" height="156" fill="none"></rect>
                  <circle cx="80" cy="216" r="12"></circle>
                  <circle cx="184" cy="216" r="12"></circle>
                  <path
                    d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                    fill="none"
                    stroke="#faf9f9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  ></path>
                </svg>
                <span className="cart_quantity_count">{calculateTotalQuantity()}</span>
              </h1>
            </a>
          </div>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h1 className="category-title">{category.category}</h1>
              <div className="product-list">
                {category.plants.map((plant, plantIndex) => (
                  <div className="product-card" key={plantIndex}>
                    <img
                      className="product-image"
                      src={plant.image}
                      alt={plant.name}
                    />
                    <div className="product-title">{plant.name}</div>
                    <div className="product-description">{plant.description}</div>
                    <div className="product-price">{plant.cost}</div>
                    <button
                      className={`product-button ${addedToCart[plant.name] ? 'added-to-cart' : ''}`}
                      disabled={addedToCart[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name] ? 'Agregado al carrito' : 'Agregar al carrito'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;