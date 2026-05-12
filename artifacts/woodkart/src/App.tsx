import { useState, useEffect, useMemo } from "react";
import mandirImg from "@assets/Screenshot_2026-05-11_192811_1778508038367.png";
import almiraImg from "@assets/Screenshot_2026-05-11_192849_1778508050661.png";
import bookshelfImg from "@assets/Screenshot_2026-05-11_193004_1778508061942.png";
import { Switch, Route, Router as WouterRouter, Link, useLocation } from "wouter";
import BlogPage from "@/pages/blog";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, ShoppingCart, Heart, User, ChevronLeft, ChevronRight, Menu, Truck, Shield, Star, Headphones, X, Plus, Minus, Home, Trees, Armchair, BedDouble, Container } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const queryClient = new QueryClient();

// Product Data
const CATEGORIES = ["Wooden Mandir", "Sofa", "Bed", "Dining Table", "Chair", "Almirah", "Bookshelf", "Wooden Decor"];

const PRODUCTS = [
  { id: 1, name: "Wooden Mandir", desc: "Sacred teak wood temple for home puja", price: 12499, category: "Wooden Mandir", rating: 4.8, icon: Home, image: mandirImg },
  { id: 2, name: "Luxury Sofa", desc: "3-seater sheesham wood frame with velvet cushions", price: 45999, category: "Sofa", rating: 4.9, icon: Armchair, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=360&fit=crop&auto=format" },
  { id: 3, name: "King Size Bed", desc: "Solid mango wood with storage drawers", price: 38500, category: "Bed", rating: 4.7, icon: BedDouble, image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=500&h=360&fit=crop&auto=format" },
  { id: 4, name: "Dining Table", desc: "6-seater rosewood dining table with chairs", price: 52000, category: "Dining Table", rating: 4.6, icon: Trees, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=500&h=360&fit=crop&auto=format" },
  { id: 5, name: "Wooden Almirah", desc: "4-door sheesham almirah with mirror", price: 28750, category: "Almirah", rating: 4.5, icon: Container, image: almiraImg },
  { id: 6, name: "Bookshelf", desc: "5-tier walnut wood open bookshelf", price: 9999, category: "Bookshelf", rating: 4.4, icon: Trees, image: bookshelfImg },
  { id: 7, name: "Wooden Chair", desc: "Handcarved teak accent chair with cushion", price: 7499, category: "Chair", rating: 4.6, icon: Armchair, image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500&h=360&fit=crop&auto=format" },
  { id: 8, name: "Luxury Decor Shelf", desc: "Floating walnut display shelf with LED groove", price: 6299, category: "Wooden Decor", rating: 4.8, icon: Container, image: "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=500&h=360&fit=crop&auto=format" },
];

const SLIDES = [
  { title: "Premium Wooden Furniture for Your Dream Home", subtitle: "Handcrafted by master artisans since 1998", gradient: "from-[#2A1B12] via-[#4A3221] to-[#3A2417]" },
  { title: "Exclusive Collection — Limited Edition Pieces", subtitle: "Sustainable sourcing, timeless craftsmanship", gradient: "from-[#3A2417] via-[#5A3F29] to-[#2A1B12]" },
  { title: "Free Delivery on Orders Above ₹25,000", subtitle: "Pan-India delivery with white-glove service", gradient: "from-[#1A0F0A] via-[#3A2417] to-[#1A0F0A]" },
];

function WoodKartApp() {
  const { toast } = useToast();
  const [cart, setCart] = useState<{product: typeof PRODUCTS[0], quantity: number}[]>(() => {
    const saved = localStorage.getItem("woodkart_cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showCartModal, setShowCartModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [customForm, setCustomForm] = useState({
    name: "", phone: "", email: "", productType: "", dimensions: "", description: "", budget: "",
  });
  const [customFormSubmitted, setCustomFormSubmitted] = useState(false);
  const [customPhotoName, setCustomPhotoName] = useState("");
  
  useEffect(() => {
    localStorage.setItem("woodkart_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const addToCart = (product: typeof PRODUCTS[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
    toast({ title: "Added to Cart", description: `${product.name} has been added to your cart.` });
  };

  const updateCartQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === id) {
        const newQ = item.quantity + delta;
        return newQ > 0 ? { ...item, quantity: newQ } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const toggleWishlist = (id: number) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(wId => wId !== id) : [...prev, id]);
    toast({ title: wishlist.includes(id) ? "Removed from Wishlist" : "Added to Wishlist" });
  };

  const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

  const handleToast = (title: string, desc?: string) => {
    toast({ title, description: desc });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* NAVBAR */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm" : "bg-transparent"}`}>
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <Trees className="w-5 h-5" />
            </div>
            <span className="font-serif text-2xl font-bold text-primary tracking-wide">WoodKart</span>
          </div>
          
          <div className="flex-1 max-w-xl hidden md:flex relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input 
              type="text" 
              placeholder="Search handcrafted furniture..." 
              className="w-full pl-9 bg-card/50 border-border/50 focus-visible:ring-primary/50 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search"
            />
          </div>

          <div className="flex items-center gap-2">
            <Link href="/blog" className="hidden md:flex items-center text-sm font-medium text-foreground/80 hover:text-primary transition-colors px-3 py-1.5 rounded-md hover:bg-primary/10" data-testid="btn-blog-nav">Blog</Link>
            <Button variant="ghost" size="sm" className="hidden md:flex text-foreground/80 hover:text-primary hover:bg-primary/10 transition-colors" onClick={() => handleToast("Seller registration coming soon!")} data-testid="btn-seller">Become Seller</Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-foreground/80 hover:text-primary hover:bg-primary/10" data-testid="btn-profile">
                  <User className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-card border-border">
                <DropdownMenuItem onClick={() => setShowLoginModal(true)} data-testid="menu-login">Login / Register</DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem onClick={() => handleToast("Your orders will appear here after login")} data-testid="menu-orders">Orders</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleToast(`You have ${wishlist.length} items in your wishlist`)} data-testid="menu-wishlist">Wishlist</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleToast("Settings coming soon!")} data-testid="menu-settings">Settings</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" className="text-foreground/80 hover:text-primary hover:bg-primary/10 hidden sm:flex" onClick={() => handleToast(`You have ${wishlist.length} items in your wishlist`)} data-testid="btn-wishlist">
              <Heart className="w-5 h-5" />
            </Button>
            
            <Button variant="ghost" size="icon" className="text-foreground/80 hover:text-primary hover:bg-primary/10 relative" onClick={() => setShowCartModal(true)} data-testid="btn-cart">
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute 1 top-1 right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center rounded-full">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </Button>
          </div>
        </div>
        
        {/* Mobile Search */}
        <div className="md:hidden px-4 pb-3">
           <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              type="text" 
              placeholder="Search..." 
              className="w-full pl-9 bg-card/50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="pt-24 md:pt-16">
        {/* CATEGORY BAR */}
        <div className="border-b border-border/50 bg-background/50 backdrop-blur sticky top-24 md:top-16 z-40">
          <div className="container mx-auto px-4 overflow-x-auto no-scrollbar flex items-center gap-2 py-3">
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(prev => prev === cat ? null : cat)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === cat ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20' : 'bg-card/50 text-foreground/80 hover:bg-card hover:text-primary border border-border/50'}`}
                data-testid={`btn-category-${cat.replace(/\s+/g, '-')}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* HERO SECTION */}
        <section className="relative w-full h-[60vh] min-h-[400px] overflow-hidden bg-background">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className={`absolute inset-0 bg-gradient-to-r ${SLIDES[currentSlide].gradient} flex items-center`}
            >
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20 mix-blend-overlay"></div>
              <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-2xl">
                  <motion.h1 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary mb-4 leading-tight drop-shadow-lg"
                  >
                    {SLIDES[currentSlide].title}
                  </motion.h1>
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="text-lg md:text-xl text-foreground/90 mb-8 max-w-lg"
                  >
                    {SLIDES[currentSlide].subtitle}
                  </motion.p>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                  >
                    <Button 
                      size="lg" 
                      className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-none font-medium shadow-[0_0_20px_rgba(201,168,76,0.3)] hover:shadow-[0_0_30px_rgba(201,168,76,0.5)] transition-all"
                      onClick={() => document.getElementById("products")?.scrollIntoView({behavior: "smooth"})}
                      data-testid="btn-shop-now"
                    >
                      Shop Now
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {SLIDES.map((_, idx) => (
              <button 
                key={idx} 
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all ${idx === currentSlide ? "w-8 bg-primary" : "bg-primary/30 hover:bg-primary/50"}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
          <button 
            onClick={() => setCurrentSlide(prev => (prev - 1 + SLIDES.length) % SLIDES.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/20 backdrop-blur hover:bg-background/40 flex items-center justify-center text-primary transition-colors z-20 hidden md:flex"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={() => setCurrentSlide(prev => (prev + 1) % SLIDES.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/20 backdrop-blur hover:bg-background/40 flex items-center justify-center text-primary transition-colors z-20 hidden md:flex"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </section>

        {/* SERVICES SECTION */}
        <section className="py-12 bg-card/30 border-y border-border/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Truck, title: "Fast Delivery", desc: "Pan-India delivery in 7-10 days" },
                { icon: Shield, title: "Secure Payments", desc: "100% safe transactions" },
                { icon: Star, title: "Premium Build", desc: "Certified master artisans" },
                { icon: Headphones, title: "24/7 Support", desc: "Dedicated customer care" }
              ].map((s, i) => (
                <div key={i} className="flex flex-col items-center text-center p-4 group">
                  <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center mb-4 group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(201,168,76,0.15)] transition-all">
                    <s.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif font-bold text-lg mb-1">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCTS GRID */}
        <section id="products" className="py-20 container mx-auto px-4 scroll-m-20">
          <div className="flex flex-col items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-4">Our Premium Collection</h2>
            <div className="w-24 h-1 bg-primary rounded-full mb-6"></div>
            {selectedCategory && (
              <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full border border-primary/20">
                <span className="text-sm font-medium">Showing: {selectedCategory}</span>
                <button onClick={() => setSelectedCategory(null)} className="hover:text-foreground transition-colors"><X className="w-4 h-4" /></button>
              </div>
            )}
            {searchQuery && (
              <p className="text-muted-foreground mt-2">Search results for "{searchQuery}"</p>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-card/30 rounded-xl border border-border border-dashed">
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <h3 className="text-xl font-serif text-foreground/80 mb-2">No products found</h3>
              <p className="text-muted-foreground mb-6">Try adjusting your search or category filter.</p>
              <Button onClick={() => {setSearchQuery(""); setSelectedCategory(null);}} variant="outline" className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground">Clear Filters</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="bg-card border-border/50 overflow-hidden group hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_10px_40px_-10px_rgba(180,130,60,0.25)] flex flex-col">
                  <div className="h-48 md:h-56 relative overflow-hidden bg-muted">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <button 
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center hover:bg-white transition-colors z-10 shadow-sm"
                      data-testid={`btn-wishlist-${product.id}`}
                    >
                      <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? "fill-red-500 text-red-500" : "text-foreground/60"}`} />
                    </button>
                  </div>
                  <CardContent className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-xs font-medium text-primary uppercase tracking-wider">{product.category}</p>
                      <div className="flex items-center gap-1 text-primary">
                        <Star className="w-3 h-3 fill-primary" />
                        <span className="text-xs font-medium">{product.rating}</span>
                      </div>
                    </div>
                    <h3 className="font-serif text-lg font-bold mb-1 group-hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">{product.desc}</p>
                    <div className="flex items-end justify-between mt-auto">
                      <div>
                        <p className="text-xs text-muted-foreground line-through opacity-70">{formatPrice(product.price * 1.2)}</p>
                        <p className="text-xl font-bold text-foreground">{formatPrice(product.price)}</p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-5 pt-0">
                    <Button 
                      className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border border-primary/20 transition-all font-medium"
                      onClick={() => addToCart(product)}
                      data-testid={`btn-add-cart-${product.id}`}
                    >
                      Add to Cart
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* TRUST SECTION */}
        <section className="py-24 bg-card relative overflow-hidden border-y border-primary/20">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDIiLz4KPC9zdmc+')] mix-blend-overlay"></div>
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
          
          <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-primary drop-shadow-sm">Trusted by 50,000+ Happy Families</h2>
            <p className="text-lg text-foreground/80 mb-12 leading-relaxed">
              Trusted craftsmanship since 1998. Every WoodKart product is handcrafted by expert artisans using premium sustainable wood, ensuring quality, durability, and customer satisfaction.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="flex flex-col items-center">
                <span className="text-4xl font-serif font-bold text-foreground mb-2">50K+</span>
                <span className="text-sm text-primary uppercase tracking-widest font-medium">Customers</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-4xl font-serif font-bold text-foreground mb-2">25+</span>
                <span className="text-sm text-primary uppercase tracking-widest font-medium">Years Experience</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-4xl font-serif font-bold text-foreground mb-2">10K+</span>
                <span className="text-sm text-primary uppercase tracking-widest font-medium">Products Delivered</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10" onClick={() => handleToast("100% quality guarantee on all products")}>Our Promise</Button>
              <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10" onClick={() => handleToast("4.8/5 average rating from 12,000+ reviews")}>Customer Reviews</Button>
              <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10" onClick={() => handleToast("Opening our full story page...")}>Learn More</Button>
            </div>
          </div>
        </section>

        {/* REQUEST CUSTOM DESIGN */}
        <section className="py-20 px-4 bg-[#fdf6ee] relative overflow-hidden" id="custom-design">
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{backgroundImage:"repeating-linear-gradient(45deg,#5a3e28 0,#5a3e28 1px,transparent 0,transparent 50%)",backgroundSize:"18px 18px"}}></div>
          <div className="container mx-auto max-w-5xl relative z-10">
            <div className="text-center mb-12">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3 bg-primary/10 px-4 py-1.5 rounded-full">Bespoke Service</span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
                Request a Custom Design
              </h2>
              <p className="text-foreground/70 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                Looking for something specific? Fill out the form below with your requirements and reference photos. We specialize in <strong className="text-primary">CNC and Laser-cut temples</strong> and fully <strong className="text-primary">customized interiors</strong> — crafted exactly the way you envision.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
              {/* LEFT — Highlights */}
              <div className="lg:col-span-2 space-y-5">
                {[
                  { icon: "✦", title: "CNC & Laser-Cut Mandirs", desc: "Precision-cut wooden temples with intricate patterns — fully personalized to your dimensions and deity preferences." },
                  { icon: "✦", title: "Custom Interior Furniture", desc: "Wardrobes, beds, study units, and more — designed to your exact room specifications." },
                  { icon: "✦", title: "Premium Wood Selection", desc: "Choose from teak, sheesham, mango, oak, or reclaimed wood. Our team guides you through every option." },
                  { icon: "✦", title: "End-to-End Service", desc: "Design → approval → build → white-glove delivery & installation, all under one roof." },
                ].map(item => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="flex gap-4 bg-white/70 border border-primary/10 rounded-2xl p-4 shadow-sm"
                  >
                    <span className="text-primary text-xl mt-0.5 flex-shrink-0">{item.icon}</span>
                    <div>
                      <p className="font-semibold text-foreground text-sm mb-1">{item.title}</p>
                      <p className="text-foreground/60 text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* RIGHT — Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-3"
              >
                {customFormSubmitted ? (
                  <div className="bg-white border border-primary/20 rounded-3xl p-10 shadow-md text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-5">
                      <Star className="w-8 h-8 text-primary fill-primary" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-3">Request Received!</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed mb-6">Thank you, <strong>{customForm.name}</strong>! Our design team will review your requirements and get back to you within <strong>24 hours</strong> on <strong>{customForm.phone || customForm.email}</strong>.</p>
                    <Button
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary/10"
                      onClick={() => { setCustomFormSubmitted(false); setCustomForm({ name:"", phone:"", email:"", productType:"", dimensions:"", description:"", budget:"" }); setCustomPhotoName(""); }}
                    >
                      Submit Another Request
                    </Button>
                  </div>
                ) : (
                  <form
                    className="bg-white border border-primary/15 rounded-3xl p-7 md:p-9 shadow-md space-y-5"
                    onSubmit={e => {
                      e.preventDefault();
                      if (!customForm.name || !customForm.phone || !customForm.description) {
                        toast({ title: "Please fill all required fields", variant: "destructive" });
                        return;
                      }
                      setCustomFormSubmitted(true);
                    }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="cd-name" className="text-xs font-semibold text-foreground/70 uppercase tracking-wide">Full Name <span className="text-red-400">*</span></Label>
                        <Input id="cd-name" placeholder="e.g. Ramesh Sharma" value={customForm.name} onChange={e => setCustomForm(f => ({...f, name: e.target.value}))} className="rounded-xl border-border/60 focus:border-primary" required />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="cd-phone" className="text-xs font-semibold text-foreground/70 uppercase tracking-wide">Phone Number <span className="text-red-400">*</span></Label>
                        <Input id="cd-phone" placeholder="+91 98765 43210" type="tel" value={customForm.phone} onChange={e => setCustomForm(f => ({...f, phone: e.target.value}))} className="rounded-xl border-border/60 focus:border-primary" required />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="cd-email" className="text-xs font-semibold text-foreground/70 uppercase tracking-wide">Email Address</Label>
                        <Input id="cd-email" placeholder="you@example.com" type="email" value={customForm.email} onChange={e => setCustomForm(f => ({...f, email: e.target.value}))} className="rounded-xl border-border/60 focus:border-primary" />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-foreground/70 uppercase tracking-wide">Product Type <span className="text-red-400">*</span></Label>
                        <Select value={customForm.productType} onValueChange={v => setCustomForm(f => ({...f, productType: v}))}>
                          <SelectTrigger className="rounded-xl border-border/60 focus:border-primary">
                            <SelectValue placeholder="Select product..." />
                          </SelectTrigger>
                          <SelectContent>
                            {["CNC / Laser-cut Mandir", "Custom Almirah / Wardrobe", "Custom Bed Frame", "Dining Table & Chairs", "Pooja Unit", "TV Unit / Entertainment Center", "Study / Office Unit", "Full Room Interior", "Other"].map(opt => (
                              <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="cd-dims" className="text-xs font-semibold text-foreground/70 uppercase tracking-wide">Dimensions / Room Size</Label>
                      <Input id="cd-dims" placeholder='e.g. Mandir: 4ft W × 6ft H, or "10×12 ft room"' value={customForm.dimensions} onChange={e => setCustomForm(f => ({...f, dimensions: e.target.value}))} className="rounded-xl border-border/60 focus:border-primary" />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="cd-desc" className="text-xs font-semibold text-foreground/70 uppercase tracking-wide">Your Requirements <span className="text-red-400">*</span></Label>
                      <Textarea
                        id="cd-desc"
                        placeholder="Describe your design — wood type preference, style (modern/traditional/Rajasthani), finishes, special carvings, colours, deity names, any reference you have seen online, etc."
                        rows={4}
                        value={customForm.description}
                        onChange={e => setCustomForm(f => ({...f, description: e.target.value}))}
                        className="rounded-xl border-border/60 focus:border-primary resize-none"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-foreground/70 uppercase tracking-wide">Approximate Budget</Label>
                        <Select value={customForm.budget} onValueChange={v => setCustomForm(f => ({...f, budget: v}))}>
                          <SelectTrigger className="rounded-xl border-border/60 focus:border-primary">
                            <SelectValue placeholder="Select range..." />
                          </SelectTrigger>
                          <SelectContent>
                            {["Under ₹10,000", "₹10,000 – ₹25,000", "₹25,000 – ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000 – ₹2,50,000", "Above ₹2,50,000"].map(opt => (
                              <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-foreground/70 uppercase tracking-wide">Reference Photo (optional)</Label>
                        <label className="flex items-center gap-2 border border-dashed border-primary/40 rounded-xl px-4 py-2.5 cursor-pointer hover:bg-primary/5 transition-colors text-sm text-foreground/60">
                          <span className="text-primary text-base">⬆</span>
                          <span className="truncate">{customPhotoName || "Upload photo / sketch"}</span>
                          <input type="file" accept="image/*,.pdf" className="hidden" onChange={e => setCustomPhotoName(e.target.files?.[0]?.name ?? "")} />
                        </label>
                      </div>
                    </div>

                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-xl text-base shadow-md hover:shadow-lg transition-all">
                      Submit Custom Design Request
                    </Button>
                    <p className="text-xs text-center text-foreground/40">Our team will contact you within 24 hours. No payment required to submit.</p>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-background pt-16 pb-8 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Trees className="w-5 h-5" />
                </div>
                <span className="font-serif text-2xl font-bold text-primary">WoodKart</span>
              </div>
              <p className="text-muted-foreground mb-6">Crafting homes, one piece at a time.</p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-colors"><FaFacebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-colors"><FaInstagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-colors"><FaTwitter size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-colors"><FaYoutube size={18} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-serif font-bold text-lg mb-4 text-foreground">Company</h4>
              <ul className="space-y-3">
                {['About Us', 'Careers', 'Press', 'Blog'].map(link => (
                  <li key={link}><button onClick={() => handleToast("Coming soon")} className="text-muted-foreground hover:text-primary transition-colors text-sm text-left">{link}</button></li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-serif font-bold text-lg mb-4 text-foreground">Support</h4>
              <ul className="space-y-3">
                {['Contact Us', 'Track Order', 'Returns & Refunds', 'FAQ'].map(link => (
                  <li key={link}><button onClick={() => handleToast(`Opening ${link}...`)} className="text-muted-foreground hover:text-primary transition-colors text-sm text-left">{link}</button></li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-serif font-bold text-lg mb-4 text-foreground">Legal</h4>
              <ul className="space-y-3">
                {['Terms & Conditions', 'Privacy Policy', 'Cookie Policy'].map(link => (
                  <li key={link}><button onClick={() => handleToast(`Opening ${link}...`)} className="text-muted-foreground hover:text-primary transition-colors text-sm text-left">{link}</button></li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© 2025 WoodKart. All rights reserved.</p>
            <div className="flex gap-4">
              <span className="text-xs text-muted-foreground/50">Made with precision</span>
            </div>
          </div>
        </div>
      </footer>

      {/* CART MODAL (Sheet) */}
      <Sheet open={showCartModal} onOpenChange={setShowCartModal}>
        <SheetContent className="w-full sm:max-w-md border-l-border bg-background p-0 flex flex-col">
          <SheetHeader className="p-6 border-b border-border bg-card/50">
            <SheetTitle className="font-serif text-2xl flex items-center gap-2">
              <ShoppingCart className="text-primary" /> Your Cart
            </SheetTitle>
            <SheetDescription>
              {cart.length > 0 ? `You have ${cart.reduce((a, b) => a + b.quantity, 0)} items in your cart.` : "Your cart is empty."}
            </SheetDescription>
          </SheetHeader>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-70">
                <ShoppingCart className="w-16 h-16 text-muted-foreground" />
                <p className="text-lg font-serif">Your cart is empty — add some beautiful furniture!</p>
                <Button variant="outline" onClick={() => setShowCartModal(false)} className="border-primary/50 text-primary hover:bg-primary/10">Continue Shopping</Button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.product.id} className="flex gap-4 p-4 rounded-xl bg-card border border-border/50 group">
                  <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-muted">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start">
                      <h4 className="font-medium font-serif line-clamp-1 group-hover:text-primary transition-colors">{item.product.name}</h4>
                      <button onClick={() => updateCartQuantity(item.product.id, -item.quantity)} className="text-muted-foreground hover:text-destructive transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{item.product.category}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <p className="font-bold text-foreground">{formatPrice(item.product.price * item.quantity)}</p>
                      <div className="flex items-center gap-2 bg-background border border-border rounded-md px-2 py-1">
                        <button onClick={() => updateCartQuantity(item.product.id, -1)} className="text-muted-foreground hover:text-primary transition-colors disabled:opacity-50" disabled={item.quantity <= 1}>
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-medium w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateCartQuantity(item.product.id, 1)} className="text-muted-foreground hover:text-primary transition-colors">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <SheetFooter className="p-6 border-t border-border bg-card/50 flex flex-col sm:flex-col gap-4">
              <div className="flex justify-between items-center w-full mb-2">
                <span className="text-muted-foreground font-medium">Subtotal</span>
                <span className="text-2xl font-bold font-serif">{formatPrice(cart.reduce((total, item) => total + (item.product.price * item.quantity), 0))}</span>
              </div>
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg rounded-none"
                onClick={() => {
                  setShowCartModal(false);
                  handleToast("Login required", "Please login to proceed with checkout.");
                  setTimeout(() => setShowLoginModal(true), 500);
                }}
                data-testid="btn-checkout"
              >
                Proceed to Checkout
              </Button>
            </SheetFooter>
          )}
        </SheetContent>
      </Sheet>

      {/* LOGIN MODAL */}
      <Dialog open={showLoginModal} onOpenChange={setShowLoginModal}>
        <DialogContent className="sm:max-w-md bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl text-center mb-2">Welcome to WoodKart</DialogTitle>
            <DialogDescription className="text-center">
              Login to access your orders, wishlist, and exclusive offers.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Input type="email" placeholder="Email address" className="bg-background border-border focus-visible:ring-primary" />
            </div>
            <div className="space-y-2">
              <Input type="password" placeholder="Password" className="bg-background border-border focus-visible:ring-primary" />
            </div>
            <Button 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" 
              onClick={() => handleToast("Login feature coming soon!")}
              data-testid="btn-login-submit"
            >
              Sign In
            </Button>
            
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border"></span></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-2 text-muted-foreground">Or continue with</span></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="border-border hover:bg-background" onClick={() => handleToast("Google login coming soon!")}>
                Google
              </Button>
              <Button variant="outline" className="border-border hover:bg-background" onClick={() => handleToast("Facebook login coming soon!")}>
                Facebook
              </Button>
            </div>
          </div>
          <DialogFooter className="sm:justify-center">
            <p className="text-sm text-muted-foreground">
              New user? <button onClick={() => handleToast("Registration coming soon!")} className="text-primary hover:underline font-medium">Register here</button>
            </p>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={WoodKartApp} />
      <Route path="/blog" component={BlogPage} />
      <Route path="*" component={WoodKartApp} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
