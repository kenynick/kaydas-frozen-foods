import React, { createContext, useContext, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import { 
  Home as HomeIcon, 
  ShoppingCart, 
  User, 
  Package, 
  ChevronLeft, 
  Plus, 
  Minus, 
  Trash2, 
  MapPin, 
  CreditCard, 
  Truck, 
  Bell,
  Search,
  Menu,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES, PRODUCTS, Product } from './data/products';

// --- Contexts ---

interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

// --- Helper Components ---

const Navbar = ({ title, showBack = false }: { title: string; showBack?: boolean }) => {
  const navigate = useNavigate();
  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {showBack && (
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-muted rounded-full">
            <ChevronLeft size={24} />
          </button>
        )}
        <h1 className="text-xl font-bold text-primary truncate">{title}</h1>
      </div>
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-muted rounded-full relative">
          <Bell size={22} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary rounded-full border-2 border-background"></span>
        </button>
      </div>
    </nav>
  );
};

const BottomNav = () => {
  const location = useLocation();
  const { cart } = useCart();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navItems = [
    { icon: HomeIcon, label: 'Home', path: '/' },
    { icon: Package, label: 'Wholesale', path: '/wholesale' },
    { icon: ShoppingCart, label: 'Cart', path: '/cart', count: cartCount },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border flex justify-around items-center h-16 px-2 pb-safe">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center w-full h-full relative ${
              isActive ? 'text-primary font-semibold' : 'text-muted-foreground'
            }`}
          >
            <item.icon size={22} className={isActive ? 'scale-110 transition-transform' : ''} />
            <span className="text-[10px] mt-1 uppercase tracking-wider">{item.label}</span>
            {item.count !== undefined && item.count > 0 && (
              <span className="absolute top-1 right-[25%] bg-secondary text-secondary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {item.count}
              </span>
            )}
            {isActive && (
              <motion.div
                layoutId="active-nav"
                className="absolute -top-[1px] w-8 h-[2px] bg-primary"
              />
            )}
          </Link>
        );
      })}
    </div>
  );
};

// --- Pages ---

const HomePage = () => {
  return (
    <div className="pb-24">
      <div className="p-4 bg-primary text-primary-foreground rounded-b-[2rem] shadow-lg mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <button className="mb-2 p-1 hover:bg-white/10 rounded-lg">
              <Menu size={24} />
            </button>
            <h2 className="text-xl font-bold">👋 Good Morning, Daniel</h2>
          </div>
          <div className="flex items-center">
            <img src="https://storage.googleapis.com/dala-prod-public-storage/attachments/851232d4-dbae-4988-9b2d-f8ac999a4f82/1783336537711_CROP_WHITE_B.png" alt="Kaydas Logo" className="h-14 w-auto" />
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/60" size={18} />
          <input 
            type="text" 
            placeholder="Search frozen proteins & staples..." 
            className="w-full bg-white text-foreground pl-10 pr-4 py-3 rounded-2xl outline-none focus:ring-2 focus:ring-secondary/50"
          />
        </div>
      </div>

      <div className="px-4 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold">Categories</h3>
          <button className="text-primary text-sm font-medium">View All</button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {CATEGORIES.slice(0, 8).map((cat) => (
            <Link key={cat.id} to={`/products/${cat.id}`} className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-border shadow-sm active:scale-95 transition-transform">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-[10px] text-center font-medium truncate w-full">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="px-4 mb-8">
        <div className="bg-secondary/10 border border-secondary/20 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <h4 className="font-bold text-secondary">Wholesale Portal</h4>
            <p className="text-xs text-muted-foreground">Order in bulk and save big!</p>
          </div>
          <Link to="/wholesale" className="bg-secondary text-secondary-foreground px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1">
            Get Quote <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <div className="px-4">
        <h3 className="text-lg font-bold mb-4">Popular Items</h3>
        <div className="grid grid-cols-2 gap-4">
          {PRODUCTS.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col">
      <Link to={`/product/${product.id}`} className="relative h-32 overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm px-2 py-0.5 rounded-lg text-[10px] font-bold text-primary">
          ₦{product.price.toLocaleString()}
        </div>
      </Link>
      <div className="p-3 flex flex-col flex-1">
        <Link to={`/product/${product.id}`} className="text-xs font-bold line-clamp-1 mb-1">{product.name}</Link>
        <p className="text-[10px] text-muted-foreground mb-3 uppercase tracking-tighter">Per {product.unit}</p>
        <button 
          onClick={() => {
            addToCart(product);
            toast.success(`Added ${product.name} to cart`);
          }}
          className="mt-auto w-full py-2 bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors rounded-xl text-[10px] font-bold flex items-center justify-center gap-1"
        >
          <Plus size={14} /> Add to Cart
        </button>
      </div>
    </div>
  );
};

const CategoryPage = () => {
  const { category } = useParams();
  const categoryData = CATEGORIES.find(c => c.id === category);
  const products = PRODUCTS.filter(p => p.category === category);

  return (
    <div className="pb-24">
      <Navbar title={categoryData?.name || 'Products'} showBack />
      <div className="p-4 grid grid-cols-2 gap-4">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
        {products.length === 0 && (
          <div className="col-span-2 py-20 text-center text-muted-foreground">
            No products found in this category.
          </div>
        )}
      </div>
    </div>
  );
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) return <div>Product not found</div>;

  return (
    <div className="pb-32">
      <Navbar title="Details" showBack />
      <div className="h-72 w-full">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-6 bg-background rounded-t-[2.5rem] -mt-10 relative z-10 border-t border-border">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-bold mb-1">{product.name}</h2>
            <span className="text-secondary font-semibold uppercase tracking-widest text-xs">{product.category}</span>
          </div>
          <div className="text-2xl font-bold text-primary">₦{product.price.toLocaleString()}</div>
        </div>
        
        <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
          <div className="bg-muted px-3 py-1 rounded-full">1 {product.unit}</div>
          <div className="bg-muted px-3 py-1 rounded-full">Available</div>
        </div>

        <h3 className="font-bold mb-2">Description</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-8">
          {product.description}
        </p>

        <div className="fixed bottom-20 left-4 right-4 z-40">
          <button 
            onClick={() => {
              addToCart(product);
              toast.success(`Added ${product.name} to cart`);
            }}
            className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <ShoppingCart size={20} /> Add to Cart — ₦{product.price.toLocaleString()}
          </button>
        </div>
      </div>
    </div>
  );
};

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, total } = useCart();
  const navigate = useNavigate();

  return (
    <div className="pb-40">
      <Navbar title="My Cart" />
      <div className="p-4 space-y-4">
        {cart.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto text-muted-foreground">
              <ShoppingCart size={40} />
            </div>
            <p className="text-muted-foreground">Your cart is empty</p>
            <Link to="/" className="inline-block px-6 py-3 bg-primary text-white rounded-xl font-bold">Start Shopping</Link>
          </div>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="bg-card border border-border p-3 rounded-2xl flex gap-3">
              <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold line-clamp-1">{item.name}</h4>
                  <p className="text-xs text-muted-foreground">₦{item.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 bg-muted rounded-lg px-2 py-1">
                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1"><Minus size={14} /></button>
                    <span className="text-xs font-bold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1"><Plus size={14} /></button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-destructive p-1">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className="fixed bottom-20 left-0 right-0 p-4 bg-background border-t border-border space-y-4">
          <div className="flex justify-between items-center text-lg font-bold">
            <span>Total</span>
            <span className="text-primary">₦{total.toLocaleString()}</span>
          </div>
          <button 
            onClick={() => navigate('/checkout')}
            className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2"
          >
            Checkout <ArrowRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
};

const CheckoutPage = () => {
  const { total, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState('123 Opebi Road, Ikeja, Lagos');
  const [loading, setLoading] = useState(false);

  const handlePayment = () => {
    setLoading(true);
    // Simulate Paystack
    setTimeout(() => {
      setLoading(false);
      toast.success('Payment Successful!');
      const orderId = Math.random().toString(36).substring(7).toUpperCase();
      clearCart();
      navigate(`/track/${orderId}`);
    }, 2000);
  };

  return (
    <div className="pb-24">
      <Navbar title="Checkout" showBack />
      <div className="p-6">
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-1 flex-1 rounded-full ${s <= step ? 'bg-primary' : 'bg-muted'}`} />
          ))}
        </div>

        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-xl font-bold mb-6">Delivery Address</h3>
            <div className="space-y-4">
              <div className="p-4 border-2 border-primary bg-primary/5 rounded-2xl flex gap-3 items-center">
                <MapPin className="text-primary" />
                <div className="flex-1">
                  <p className="font-bold text-sm">Home</p>
                  <p className="text-xs text-muted-foreground">{address}</p>
                </div>
                <button className="text-xs font-bold text-primary">Edit</button>
              </div>
              <button className="w-full py-3 border border-dashed border-border rounded-2xl text-sm font-medium text-muted-foreground flex items-center justify-center gap-2">
                <Plus size={16} /> Add New Address
              </button>
            </div>
            <button onClick={() => setStep(2)} className="w-full mt-10 py-4 bg-primary text-white rounded-2xl font-bold">Continue</button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-xl font-bold mb-6">Delivery Method</h3>
            <div className="space-y-4">
              <div className="p-4 border-2 border-primary bg-primary/5 rounded-2xl flex items-center justify-between">
                <div className="flex gap-3 items-center">
                  <Truck className="text-primary" />
                  <div>
                    <p className="font-bold text-sm">Standard Delivery</p>
                    <p className="text-xs text-muted-foreground">2-4 Hours</p>
                  </div>
                </div>
                <span className="font-bold text-sm">₦1,500</span>
              </div>
              <div className="p-4 border border-border rounded-2xl flex items-center justify-between opacity-60">
                <div className="flex gap-3 items-center">
                  <Clock className="text-muted-foreground" />
                  <div>
                    <p className="font-bold text-sm">Scheduled Delivery</p>
                    <p className="text-xs text-muted-foreground">Choose your time</p>
                  </div>
                </div>
                <span className="font-bold text-sm">₦2,500</span>
              </div>
            </div>
            <div className="flex gap-4 mt-10">
              <button onClick={() => setStep(1)} className="flex-1 py-4 bg-muted rounded-2xl font-bold">Back</button>
              <button onClick={() => setStep(3)} className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold">Continue</button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-xl font-bold mb-6">Payment</h3>
            <div className="bg-card border border-border rounded-2xl p-6 space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₦{total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery</span>
                <span>₦1,500</span>
              </div>
              <div className="border-t border-border pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-primary">₦{(total + 1500).toLocaleString()}</span>
              </div>
            </div>

            <button 
              onClick={handlePayment} 
              disabled={loading}
              className="w-full py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 relative"
            >
              {loading ? (
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Pay with Paystack <CreditCard size={20} /></>
              )}
            </button>
            <button onClick={() => setStep(2)} className="w-full mt-4 py-4 bg-muted rounded-2xl font-bold">Back</button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

const WholesalePage = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="pb-24">
      <Navbar title="Wholesale Orders" />
      <div className="p-6">
        <div className="bg-gradient-to-br from-primary to-secondary p-8 rounded-[2rem] text-white mb-8 shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">Wholesale & Bulk</h2>
            <p className="text-sm opacity-90 mb-6">Partner with Kaydas for high-volume supply. Freshness guaranteed at industrial scale.</p>
            <div className="flex gap-4">
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                <p className="text-[10px] uppercase font-bold tracking-widest opacity-70">Starting at</p>
                <p className="text-xl font-bold">₦150k</p>
              </div>
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                <p className="text-[10px] uppercase font-bold tracking-widest opacity-70">Discounts</p>
                <p className="text-xl font-bold">Up to 25%</p>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-3xl"></div>
        </div>

        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-10 space-y-4"
          >
            <div className="w-20 h-20 bg-secondary/20 text-secondary rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={40} />
            </div>
            <h3 className="text-xl font-bold">Request Sent!</h3>
            <p className="text-muted-foreground text-sm">Our wholesale team will contact you within 2 hours with a custom quote.</p>
            <button onClick={() => setSubmitted(false)} className="px-6 py-2 border border-primary text-primary rounded-xl font-bold">New Request</button>
          </motion.div>
        ) : (
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
              toast.success('Quote request submitted successfully!');
            }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-muted-foreground">Full Name / Business Name</label>
              <input required type="text" className="w-full p-4 rounded-2xl bg-muted border-none outline-none focus:ring-2 focus:ring-primary/20" placeholder="e.g. Kaydas Restaurant" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-muted-foreground">Item Description</label>
              <textarea required className="w-full p-4 rounded-2xl bg-muted border-none outline-none focus:ring-2 focus:ring-primary/20 min-h-[120px]" placeholder="e.g. 10 cartons of chicken wings, 5 bags of rice..."></textarea>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-muted-foreground">Expected Delivery Date</label>
              <input required type="date" className="w-full p-4 rounded-2xl bg-muted border-none outline-none focus:ring-2 focus:ring-primary/20" />
            </div>
            <button type="submit" className="w-full py-4 bg-secondary text-secondary-foreground rounded-2xl font-bold shadow-lg shadow-secondary/20">Request Bulk Quote</button>
          </form>
        )}
      </div>
    </div>
  );
};

const OrderTrackingPage = () => {
  const { id } = useParams();
  const [status, setStatus] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(prev => (prev < 3 ? prev + 1 : prev));
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const statuses = [
    { id: 1, label: 'Order Placed', time: '12:45 PM', icon: Package },
    { id: 2, label: 'Out for Delivery', time: '01:15 PM', icon: Truck },
    { id: 3, label: 'Delivered', time: 'Arriving soon', icon: CheckCircle2 },
  ];

  return (
    <div className="pb-24">
      <Navbar title={`Track #${id}`} showBack />
      <div className="relative h-64 bg-muted overflow-hidden">
        {/* Mock Map View */}
        <div className="absolute inset-0 bg-[#e5e7eb] flex items-center justify-center">
          <div className="relative w-full h-full">
            <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-primary rounded-full animate-pulse"></div>
            <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-secondary rounded-full"></div>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          </div>
        </div>
        <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-sm p-4 rounded-2xl flex items-center gap-4 border border-border">
          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
            <Truck size={24} />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground font-medium">Courier</p>
            <p className="font-bold">Musa Ibrahim</p>
          </div>
          <button className="bg-primary text-white p-2 rounded-xl"><Plus size={20} className="rotate-45" /></button>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-bold mb-6">Delivery Status</h3>
        <div className="space-y-8 relative">
          <div className="absolute left-[21px] top-2 bottom-2 w-0.5 bg-muted"></div>
          {statuses.map((s) => (
            <div key={s.id} className="flex gap-4 relative">
              <div className={`w-11 h-11 rounded-full flex items-center justify-center z-10 ${
                s.id <= status ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
              }`}>
                <s.icon size={20} />
              </div>
              <div>
                <p className={`font-bold text-sm ${s.id <= status ? 'text-foreground' : 'text-muted-foreground'}`}>{s.label}</p>
                <p className="text-xs text-muted-foreground">{s.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ProfilePage = () => {
  return (
    <div className="pb-24">
      <Navbar title="My Profile" />
      <div className="p-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary text-3xl font-bold">
            JD
          </div>
          <div>
            <h2 className="text-xl font-bold">John Doe</h2>
            <p className="text-sm text-muted-foreground">+234 812 345 6789</p>
          </div>
        </div>

        <div className="space-y-2">
          {[
            { label: 'Order History', icon: Package },
            { label: 'Saved Addresses', icon: MapPin },
            { label: 'Payment Methods', icon: CreditCard },
            { label: 'Notifications', icon: Bell },
          ].map((item, i) => (
            <button key={i} className="w-full p-4 bg-card border border-border rounded-2xl flex items-center justify-between group active:bg-muted transition-colors">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-xl group-active:bg-background"><item.icon size={18} className="text-primary" /></div>
                <span className="font-medium text-sm">{item.label}</span>
              </div>
              <ChevronLeft className="rotate-180 text-muted-foreground" size={18} />
            </button>
          ))}
        </div>

        <button className="w-full mt-10 py-4 text-destructive font-bold border border-destructive/20 rounded-2xl">
          Log Out
        </button>
      </div>
    </div>
  );
};

// --- App Wrapper ---

const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-background text-foreground font-sans max-w-md mx-auto relative shadow-2xl overflow-x-hidden">
          <main className="min-h-screen">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products/:category" element={<CategoryPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/wholesale" element={<WholesalePage />} />
                <Route path="/track/:id" element={<OrderTrackingPage />} />
              </Routes>
            </AnimatePresence>
          </main>
          <BottomNav />
          <Toaster position="top-center" richColors />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
