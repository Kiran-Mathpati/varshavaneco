import React, { useState, useEffect } from 'react';
import { ShoppingCart, X, Plus, Minus, Leaf, ShieldCheck, Truck } from 'lucide-react';
import './index.css';

const PRODUCTS = [
  {
    id: 1,
    name: 'Premium Kesar Mangoes (1 kg)',
    description: 'Naturally ripened, export quality Kesar mangoes fresh from our orchard. Carbide-free.',
    price: 150,
    image: '/image_5964478c.png'
  },
  {
    id: 2,
    name: 'Family Pack Kesar (1 kg)',
    description: 'Perfect for families. Enjoy the sweet, rich flavor of our signature Kesar mangoes.',
    price: 300,
    image: '/image_90c3adb6.png'
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', address: '', pincode: '' });
  const [popupMsg, setPopupMsg] = useState(null);
  const [isQrOpen, setIsQrOpen] = useState(false);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) => prev.map((item) => {
      if (item.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }).filter(item => item.qty > 0));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone' || name === 'pincode') {
      const sanitized = value.replace(/\D/g, '');
      const maxLength = name === 'phone' ? 10 : 6;
      setFormData({ ...formData, [name]: sanitized.slice(0, maxLength) });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const generateWhatsAppMessage = (paymentMethod = 'WhatsApp/Cash') => {
    let msg = `*New Order - Varshavaneco*\n\n`;
    msg += `*Payment Method:* ${paymentMethod}\n\n`;
    msg += `*Customer Details:*\nName: ${formData.name}\nPhone: ${formData.phone}\n`;
    if (formData.email) msg += `Email: ${formData.email}\n`;
    msg += `Address: ${formData.address}\nPincode: ${formData.pincode}\n\n`;
    msg += `*Order Details:*\n`;
    cart.forEach(item => {
      msg += `- ${item.name} x ${item.qty} = ₹${item.price * item.qty}\n`;
    });
    msg += `\n*Total Amount:* ₹${cartTotal}`;
    return encodeURIComponent(msg);
  };

  const payViaWhatsApp = () => {
    if (!formData.name || !formData.phone || !formData.address || !formData.pincode) {
      setPopupMsg('Please fill all required details before ordering.');
      return;
    }
    if (formData.phone.length !== 10) {
      setPopupMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (formData.pincode.length !== 6) {
      setPopupMsg('Please enter a valid 6-digit pincode.');
      return;
    }
    const whatsappNumber = '918830202127'; // REPLACE WITH ACTUAL NUMBER
    const url = `https://wa.me/${whatsappNumber}?text=${generateWhatsAppMessage()}`;
    window.open(url, '_blank');
  };

  const payOnline = () => {
    if (!formData.name || !formData.phone || !formData.address || !formData.pincode) {
      setPopupMsg('Please fill all required details before paying.');
      return;
    }
    if (formData.phone.length !== 10) {
      setPopupMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (formData.pincode.length !== 6) {
      setPopupMsg('Please enter a valid 6-digit pincode.');
      return;
    }
    if (cartTotal === 0) return;

    setIsQrOpen(true);
  };

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <div className="nav-brand">
            <img src="/29cc92ca-f752-4673-b69a-d227cc58098a.png" alt="Varshavaneco Logo" style={{ height: '50px' }} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center' }}>
              <span style={{ lineHeight: '1.1' }}>varshavaneco</span>
              <span style={{ fontSize: '0.75rem', fontWeight: '500', color: 'var(--text-light)', letterSpacing: '0.5px', marginTop: '2px' }}>Where the land breathes..</span>
            </div>
          </div>
          <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
            <ShoppingCart size={20} />
            {cart.length > 0 && (
              <span className="cart-badge">{cart.reduce((acc, item) => acc + item.qty, 0)}</span>
            )}
          </button>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <h1>Premium Organic Kesar Mangoes</h1>
          <p>Fresh from our agro-tourism resort orchard to your home. Naturally ripened, pure, and delicious.</p>
          <button className="btn btn-primary" onClick={() => {
            document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
          }}>
            Shop Now
          </button>
        </div>
      </header>

      <section id="shop" className="section bg-color">
        <div className="container">
          <div className="text-center mb-8">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Our Produce</h2>
            <p style={{ color: 'var(--text-light)' }}>Handpicked with care, delivered with love.</p>
          </div>
          <div className="products-grid">
            {PRODUCTS.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-img-wrapper">
                  <img src={product.image} alt={product.name} className="product-img" />
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-desc">{product.description}</p>
                  <div className="product-price">₹{product.price}</div>
                  <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: '#fff' }}>
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon"><Leaf size={32} /></div>
              <h3>100% Organic</h3>
              <p style={{ color: 'var(--text-light)', marginTop: '10px' }}>Zero chemicals or carbides used in ripening.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><ShieldCheck size={32} /></div>
              <h3>Farm to Home</h3>
              <p style={{ color: 'var(--text-light)', marginTop: '10px' }}>Sourced directly from our own Varshavaneco orchard.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><Truck size={32} /></div>
              <h3>Safe Delivery</h3>
              <p style={{ color: 'var(--text-light)', marginTop: '10px' }}>Packed securely in eco-friendly boxes to prevent damage.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-col">
              <div className="nav-brand" style={{ marginBottom: '20px' }}>
                <img src="/29cc92ca-f752-4673-b69a-d227cc58098a.png" alt="Varshavaneco Logo" style={{ height: '60px' }} />
              </div>
              <p>An Agro Tourism Resort</p>
              <p><em>Where the land breathes.</em></p>
            </div>
            <div className="footer-col">
              <h3>Contact Us</h3>
              <p>Email: varshavaneco@gmail.com</p>
              <p>Phone: +91 8830202127</p>
            </div>
            <div className="footer-col">
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="https://www.instagram.com/varshavaneco?igsh=MWM0aXRlenpzemgxZA==" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="url(#instagram-gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <defs>
                      <linearGradient id="instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#fdf497" />
                        <stop offset="5%" stopColor="#fdf497" />
                        <stop offset="45%" stopColor="#fd5949" />
                        <stop offset="60%" stopColor="#d6249f" />
                        <stop offset="90%" stopColor="#285AEB" />
                      </linearGradient>
                    </defs>
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a href="https://www.facebook.com/share/1J9EgsUEwD/" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 12c0-6.627-5.373-12-12-12S0 5.373 0 12c0 5.99 4.388 10.954 10.125 11.854V15.47H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12z" fill="#1877F2" />
                    <path d="M16.632 15.47l.532-3.47h-3.328v-2.25c0-.949.465-1.874 1.956-1.874h1.468V6.923s-1.374-.235-2.686-.235c-2.741 0-4.533 1.662-4.533 4.669v2.648H7.078v3.47h3.047v8.385a12.09 12.09 0 003.75 0V15.47h2.796z" fill="white" />
                  </svg>
                </a>
                <a href="https://www.youtube.com/@varshavaneco" aria-label="YouTube" target="_blank" rel="noopener noreferrer">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.553a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.553 9.388.553 9.388.553s7.518 0 9.388-.553a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837z" fill="#FF0000" />
                    <path d="M9.5 8.5V15.5L16.5 12L9.5 8.5z" fill="white" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="footer-col">
              <h3>Our Location</h3>
              <div className="footer-map-container">
                <iframe
                  title="Varshavaneco Resort Google Map"
                  src="https://maps.google.com/maps?q=varshavaneco%20Resort,%20Mawsala,%20Tq,%20Khuldabad%20,%20Maharashtra%20431101&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} Varshavaneco. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Cart Drawer Overlay */}
      <div className={`cart-drawer-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}></div>

      {/* Cart Drawer */}
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button onClick={() => setIsCartOpen(false)}><X size={24} /></button>
        </div>

        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="empty-cart">Your cart is empty</div>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <div className="cart-item-title">{item.name}</div>
                    <div className="cart-item-price">₹{item.price}</div>
                    <div className="qty-control" style={{ width: 'fit-content' }}>
                      <button className="qty-btn" onClick={() => updateQty(item.id, -1)}><Minus size={14} /></button>
                      <span className="qty-value">{item.qty}</span>
                      <button className="qty-btn" onClick={() => updateQty(item.id, 1)}><Plus size={14} /></button>
                    </div>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: '30px' }}>
                <h3 style={{ marginBottom: '15px' }}>Delivery Details</h3>
                <div className="checkout-form">
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600 }}>Full Name <span style={{ color: 'red' }}>*</span></label>
                    <input type="text" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleInputChange} style={{ marginBottom: 0 }} />
                  </div>
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600 }}>Phone Number <span style={{ color: 'red' }}>*</span></label>
                    <input type="tel" name="phone" placeholder="Enter your phone number" value={formData.phone} onChange={handleInputChange} style={{ marginBottom: 0 }} />
                  </div>
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600 }}>Email ID <span style={{ color: 'gray', fontWeight: 'normal' }}>(Optional)</span></label>
                    <input type="email" name="email" placeholder="Enter your email ID" value={formData.email} onChange={handleInputChange} style={{ marginBottom: 0 }} />
                  </div>
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600 }}>Complete Delivery Address <span style={{ color: 'red' }}>*</span></label>
                    <textarea name="address" placeholder="House no, Building, Street, Area" rows="3" value={formData.address} onChange={handleInputChange} style={{ marginBottom: 0 }}></textarea>
                  </div>
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600 }}>Pincode <span style={{ color: 'red' }}>*</span></label>
                    <input type="text" name="pincode" placeholder="6-digit Pincode" value={formData.pincode} onChange={handleInputChange} style={{ marginBottom: 0 }} />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="total-row">
              <span>Total</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="checkout-buttons">
              <button className="btn btn-outline" style={{ width: '100%' }} onClick={payViaWhatsApp}>
                Order via WhatsApp
              </button>
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={payOnline}>
                Pay Online
              </button>
            </div>
          </div>
        )}
      </div>

      {/* QR Code Payment Modal */}
      {isQrOpen && (
        <div className="custom-popup-overlay">
          <div className="custom-popup qr-popup" style={{ maxWidth: '450px', position: 'relative' }}>
            <button 
              onClick={() => setIsQrOpen(false)} 
              style={{ position: 'absolute', top: '15px', right: '15px', color: 'var(--text-light)', cursor: 'pointer' }}
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.25rem' }}>
                <Leaf size={24} />
                <span>Scan & Pay Online</span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', textAlign: 'center' }}>
                Scan the QR code below using any UPI app (GPay, PhonePe, Paytm) to make the payment.
              </p>
              
              <div style={{ 
                border: '4px solid var(--primary)', 
                borderRadius: '12px', 
                padding: '10px', 
                backgroundColor: '#fff',
                boxShadow: 'var(--shadow-md)',
                display: 'inline-flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                <img 
                  src="/WhatsApp Image 2026-05-24 at 9.47.17 AM.jpeg" 
                  alt="UPI QR Code" 
                  style={{ width: '220px', height: '220px', objectFit: 'contain' }} 
                />
              </div>

              <div style={{ 
                backgroundColor: 'rgba(74, 123, 60, 0.1)', 
                padding: '12px 20px', 
                borderRadius: '8px', 
                width: '100%',
                textAlign: 'center',
                border: '1px dashed var(--primary)'
              }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Amount to Pay</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 'bold', color: 'var(--primary)', marginTop: '2px' }}>₹{cartTotal}</div>
              </div>

              <div style={{ width: '100%', marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button 
                  className="btn btn-whatsapp" 
                  style={{ width: '100%', gap: '10px' }}
                  onClick={() => {
                    // Send message via WhatsApp specifying that payment was made online
                    const whatsappNumber = '918830202127';
                    const message = generateWhatsAppMessage('Paid Online (UPI/QR Code)');
                    const url = `https://wa.me/${whatsappNumber}?text=${message}`;
                    window.open(url, '_blank');
                    
                    // Clear cart and close modals
                    setCart([]);
                    setIsCartOpen(false);
                    setIsQrOpen(false);
                    setPopupMsg('Thank you! Your order details and online payment confirmation request have been sent via WhatsApp.');
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '4px' }}>
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.03-5.115-2.906-6.99C16.654 1.876 14.179 1.84 11.95 1.84c-5.438 0-9.865 4.42-9.87 9.864 0 1.747.465 3.454 1.347 4.973l-.995 3.633 3.725-.976zm13.125-7.39c-.27-.134-1.597-.788-1.846-.878-.25-.09-.43-.134-.61.134-.18.27-.696.878-.853 1.058-.157.18-.314.202-.584.067-.27-.135-1.138-.419-2.167-1.338-.802-.714-1.343-1.598-1.5-1.868-.157-.27-.017-.417.118-.552.122-.122.27-.315.405-.472.135-.157.18-.27.27-.45.09-.18.045-.337-.022-.472-.068-.135-.61-1.472-.836-2.013-.22-.53-.44-.457-.61-.466-.157-.008-.337-.01-.517-.01-.18 0-.472.067-.72.337-.246.27-.944.922-.944 2.247 0 1.325.966 2.607 1.1 2.787.135.18 1.9 2.9 4.606 4.07.643.277 1.145.443 1.536.568.646.205 1.234.176 1.7.107.519-.078 1.597-.652 1.822-1.282.225-.63.225-1.17.157-1.282-.067-.11-.25-.202-.52-.337z"/>
                  </svg>
                  Confirm & Share on WhatsApp
                </button>
                <button 
                  className="btn btn-outline" 
                  style={{ width: '100%' }}
                  onClick={() => setIsQrOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Alert Popup */}
      {popupMsg && (
        <div className="custom-popup-overlay">
          <div className="custom-popup">
            <div style={{ marginBottom: '20px', color: 'var(--text-main)', fontSize: '1.1rem' }}>
              {popupMsg}
            </div>
            <button className="btn btn-primary" onClick={() => setPopupMsg(null)} style={{ width: '100%' }}>
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
