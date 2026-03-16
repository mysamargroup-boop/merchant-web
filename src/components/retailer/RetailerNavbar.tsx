"use client"

import Link from "next/link";
import { Search, Store, Bell, Mic, Heart, ShoppingBag, Menu, User, Settings, LogOut, Package, LayoutGrid, MapPin, Phone, Mail, ShieldCheck, Moon, Zap, Trash2, X, TrendingUp, ChevronRight, Clock, QrCode, BarChart3, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { INITIAL_ORDERS } from "@/lib/data-mock";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "@/hooks/use-toast";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export function RetailerNavbar() {
  const router = useRouter();
  const wishlistCount = useStore((state) => state.wishlist.length);
  const cart = useStore((state) => state.cart);
  const cartCount = cart.length;
  const searchQuery = useStore((state) => state.searchQuery);
  const setSearchQuery = useStore((state) => state.setSearchQuery);
  const isProfileOpen = useStore((state) => state.isProfileOpen);
  const setProfileOpen = useStore((state) => state.setProfileOpen);
  const isSettingsOpen = useStore((state) => state.isSettingsOpen);
  const setSettingsOpen = useStore((state) => state.setSettingsOpen);
  const isCartOpen = useStore((state) => state.isCartOpen);
  const setCartOpen = useStore((state) => state.setCartOpen);
  const isDarkMode = useStore((state) => state.isDarkMode);
  const setDarkMode = useStore((state) => state.setDarkMode);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const notifications = useStore((state) => state.notifications);
  const setNotifications = useStore((state) => state.setNotifications);
  const clearNotifications = useStore((state) => state.clearNotifications);
  const userProfile = useStore((state) => state.userProfile);
  const updateProfile = useStore((state) => state.updateProfile);
  const saveOrder = useStore((state) => state.saveOrder);
  const orderHistory = useStore((state) => state.orderHistory);
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // Edit Profile States
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState(userProfile);

  // Simulated Push Notifications
  useEffect(() => {
    const hasSeenPushAlerts = sessionStorage.getItem('hasSeenPushAlerts');
    
    if (!hasSeenPushAlerts) {
      sessionStorage.setItem('hasSeenPushAlerts', 'true');
      
      const timer1 = setTimeout(() => {
        toast({
          title: "📉 Price Drop Alert!",
          description: "Amul Butter is now 10% off wholesale. Restock now!",
          duration: 5000,
        });
        
        // Add to notifications store
        setNotifications([{
          id: `notif-${Date.now()}`,
          title: "Price Drop: Amul Butter",
          desc: "Amul Butter is now 10% off wholesale price today.",
          time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        }, ...useStore.getState().notifications]);

      }, 3000);

      const timer2 = setTimeout(() => {
         toast({
          title: "📦 New Stock Alert!",
          description: "Fresh Malai Paneer just arrived in your area warehouse.",
          duration: 5000,
        });

        // Add to notifications store
        setNotifications([{
          id: `notif-${Date.now()+1}`,
          title: "New Stock: Malai Paneer",
          desc: "Fresh Malai Paneer just arrived in your area warehouse.",
          time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        }, ...useStore.getState().notifications]);
      }, 8000);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, []);

  useEffect(() => {
    setEditForm(userProfile);
  }, [userProfile]);

  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      toast({
        title: "Not Supported",
        description: "Your browser does not support voice search.",
        variant: "destructive",
      });
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      toast({ title: "Listening...", description: "Speak now to search products." });
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      setIsListening(false);
      router.push('/retailer/catalog');
    };

    recognition.onerror = () => {
      setIsListening(false);
      toast({ title: "Error", description: "Could not recognize voice. Try again.", variant: "destructive" });
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.wholesalePrice * item.quantity), 0);
  const totalMrp = cart.reduce((acc, item) => acc + (item.mrp * item.quantity), 0);
  const savings = totalMrp - subtotal;
  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  const handleClearNotifications = () => {
    clearNotifications();
    toast({
      title: "Inbox Cleared",
      description: "All notifications have been marked as read.",
    });
  };

  const handleNotificationClick = (notif: typeof notifications[0]) => {
    setNotifications(notifications.filter(n => n.id !== notif.id));
    if (notif.title.toLowerCase().includes('order')) {
      router.push('/retailer/orders');
    } else {
      router.push('/retailer/catalog');
    }
    toast({
      title: "Notification Read",
      description: `Opening ${notif.title} details.`,
    });
  };



  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    setCartOpen(false);

    // Save to order history
    const orderId = `ORD-${Math.floor(Math.random() * 90000) + 10000}`;
    saveOrder({
      id: orderId,
      items: [...cart],
      subtotal,
      gst,
      total,
      savings,
      createdAt: new Date().toISOString(),
    });

    const orderDetails = cart.map(item => `- ${item.name} (${item.quantity} units) @ ₹${item.wholesalePrice}`).join('\n');
    const message = `Hello Wholesale Mart!\n\nI want to place a new order:\n\nOrder ID: ${orderId}\n${orderDetails}\n\nSubtotal: ₹${subtotal.toLocaleString()}\nGST (18%): ₹${gst.toLocaleString()}\nTotal Amount: ₹${total.toLocaleString()}\n\n_I am saving ₹${savings.toLocaleString()} on this wholesale purchase!_\n\nPlease confirm my order.`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    
    toast({
      title: "Order Saved!",
      description: `Order ${orderId} saved to history & redirecting to WhatsApp.`,
    });

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      router.push('/retailer/order-success');
    }, 500);
  };

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 transition-all">
      <div className="flex items-center px-4 py-4 justify-between gap-4 max-w-[1440px] mx-auto">
        <div className="flex items-center gap-4">
          <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
            <SheetTrigger asChild>
              <button className="p-2 hover:bg-orange-500 hover:text-white rounded-2xl lg:hidden text-slate-600 dark:text-slate-400 transition-all group">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="rounded-r-[2.5rem] border-none shadow-2xl p-0 overflow-hidden dark:bg-slate-900">
              <div className="flex flex-col h-full bg-white dark:bg-slate-900">
                <SheetHeader className="p-8 border-b bg-slate-50/50 dark:bg-slate-800/50">
                  <SheetTitle className="flex items-center gap-3">
                    <div className="bg-gradient-to-br from-orange-500 to-red-600 p-2.5 rounded-2xl text-white shadow-xl shadow-orange-200">
                      <Store className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">Wholesale<span className="text-orange-500">Mart</span></span>
                  </SheetTitle>
                </SheetHeader>
                <ScrollArea className="flex-1 py-8 px-4 space-y-8 no-scrollbar">
                  <div className="space-y-1">
                    <p className="px-4 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">Main Menu</p>
                    <Link href="/retailer/catalog" onClick={closeSidebar} className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-orange-50 dark:hover:bg-orange-500/10 text-slate-700 dark:text-slate-300 font-bold transition-all group">
                      <LayoutGrid className="h-5 w-5 text-orange-500 group-hover:scale-110 transition-transform" /> Catalog
                    </Link>
                    <Link href="/retailer/orders" onClick={closeSidebar} className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-orange-50 dark:hover:bg-orange-500/10 text-slate-700 dark:text-slate-300 font-bold transition-all group">
                      <Package className="h-5 w-5 text-orange-500 group-hover:scale-110 transition-transform" /> My Orders
                    </Link>
                    <Link href="/retailer/wishlist" onClick={closeSidebar} className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-orange-50 dark:hover:bg-orange-500/10 text-slate-700 dark:text-slate-300 font-bold transition-all group">
                      <Heart className="h-5 w-5 text-orange-500 group-hover:scale-110 transition-transform" /> Wishlist
                    </Link>
                    <Link href="/retailer/order-history" onClick={closeSidebar} className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-orange-50 dark:hover:bg-orange-500/10 text-slate-700 dark:text-slate-300 font-bold transition-all group">
                      <Clock className="h-5 w-5 text-orange-500 group-hover:scale-110 transition-transform" /> Order History
                    </Link>
                    <Link href="/retailer/qr" onClick={closeSidebar} className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-orange-50 dark:hover:bg-orange-500/10 text-slate-700 dark:text-slate-300 font-bold transition-all group">
                      <QrCode className="h-5 w-5 text-orange-500 group-hover:scale-110 transition-transform" /> QR Code
                    </Link>
                  </div>
                  <div className="space-y-1 pt-6 border-t dark:border-slate-800">
                    <p className="px-4 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">Account</p>
                    <button onClick={() => { setProfileOpen(true); closeSidebar(); }} className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-orange-50 dark:hover:bg-orange-500/10 text-slate-700 dark:text-slate-300 font-bold transition-all text-left">
                      <User className="h-5 w-5 text-slate-400 dark:text-slate-500" /> My Profile
                    </button>
                    <button onClick={() => { setSettingsOpen(true); closeSidebar(); }} className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-orange-50 dark:hover:bg-orange-500/10 text-slate-700 dark:text-slate-300 font-bold transition-all text-left">
                      <Settings className="h-5 w-5 text-slate-400 dark:text-slate-500" /> Settings
                    </button>
                    <Link href="/" onClick={closeSidebar} className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 font-bold transition-all group">
                      <LogOut className="h-5 w-5 group-hover:translate-x-1 transition-transform" /> Logout
                    </Link>
                  </div>
                </ScrollArea>
              </div>
            </SheetContent>
          </Sheet>
          
          <Link href="/retailer/catalog" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-orange-500 to-red-600 p-2 rounded-2xl text-white shadow-lg shadow-orange-200 group-hover:scale-105 transition-transform">
              <Store className="h-5 w-5" />
            </div>
            <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-white hidden sm:block">Wholesale<span className="text-orange-500">Mart</span></h1>
          </Link>
        </div>

        <div className="flex-1 max-w-lg hidden md:block">
          <div className="relative">
            <div className="flex w-full items-center rounded-2xl bg-slate-100 dark:bg-slate-900 border-2 border-transparent focus-within:border-orange-200 dark:focus-within:border-orange-500 focus-within:bg-white dark:focus-within:bg-slate-900 transition-all h-12 px-4 shadow-inner">
              <Search className="h-5 w-5 text-slate-400 dark:text-slate-500 mr-2" />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-none focus:ring-0 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 font-medium outline-none" 
                placeholder="Search brands, products..." 
              />
              <Mic 
                onClick={handleVoiceSearch}
                className={`h-5 w-5 cursor-pointer transition-all ${isListening ? 'text-orange-500 animate-pulse scale-125' : 'text-slate-400 dark:text-slate-500 hover:text-orange-500'}`} 
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/retailer/wishlist">
            <Button variant="ghost" size="icon" className="rounded-2xl relative hover:bg-orange-500 hover:text-white transition-all border-none group">
              <Heart className={`h-6 w-6 group-hover:text-white ${wishlistCount > 0 ? 'fill-primary text-primary' : 'text-slate-400 dark:text-slate-500'}`} />
              {wishlistCount > 0 && (
                <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white border-2 border-white group-hover:bg-white group-hover:text-orange-500">
                  {wishlistCount}
                </span>
              )}
            </Button>
          </Link>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-2xl relative hover:bg-orange-500 hover:text-white transition-all border-none group">
                <Bell className="h-6 w-6 text-slate-400 dark:text-slate-500 group-hover:text-white" />
                {notifications.length > 0 && (
                  <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white border-2 border-white group-hover:bg-white group-hover:text-orange-500">
                    {notifications.length}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0 rounded-[2rem] border-none shadow-2xl overflow-hidden mt-2 dark:bg-slate-900" align="end">
              <div className="bg-gradient-to-r from-orange-500 to-red-600 p-5">
                <h3 className="text-white font-black text-sm">Notifications</h3>
                <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest mt-1">{notifications.length} New Updates Today</p>
              </div>
              <div className="max-h-[380px] overflow-y-auto custom-scrollbar overscroll-contain p-2">
                {notifications.length === 0 ? (
                  <div className="p-10 text-center space-y-2">
                    <p className="text-sm font-black text-slate-900 dark:text-white">Inbox Empty</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">You're all caught up!</p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {notifications.map((notif) => (
                      <div 
                        key={notif.id} 
                        onClick={() => handleNotificationClick(notif)}
                        className="p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer group"
                      >
                        <p className="text-sm font-black text-slate-900 dark:text-white group-hover:text-orange-600 transition-colors">{notif.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{notif.desc}</p>
                        <p className="text-[10px] text-orange-500 font-bold uppercase mt-2">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {notifications.length > 0 && (
                <button 
                  onClick={handleClearNotifications}
                  className="w-full py-4 text-[10px] font-black text-slate-400 hover:text-orange-500 dark:text-slate-500 dark:hover:text-orange-500 transition-colors bg-slate-50/50 dark:bg-slate-800/50 uppercase tracking-widest border-t dark:border-slate-800"
                >
                  Clear All Notifications
                </button>
              )}
            </PopoverContent>
          </Popover>

          <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-2xl relative hover:bg-orange-500 hover:text-white transition-all border-none group">
                <ShoppingBag className="h-6 w-6 text-slate-400 dark:text-slate-500 group-hover:text-white" />
                {cartCount > 0 && (
                  <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white border-2 border-white group-hover:bg-white group-hover:text-orange-500">
                    {cartCount}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md p-0 border-none shadow-2xl rounded-l-[3rem] [&>button]:hidden dark:bg-slate-900">
              <div className="h-full flex flex-col bg-white dark:bg-slate-900">
                <SheetHeader className="p-8 border-b dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex flex-row items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <SheetTitle className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Your Cart</SheetTitle>
                      <span className="bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                        {cartCount} Items
                      </span>
                    </div>
                    <SheetDescription className="text-slate-500 dark:text-slate-400 font-medium text-left">Verify your bulk items before finalizing.</SheetDescription>
                  </div>
                  <SheetClose asChild>
                    <button className="size-10 rounded-2xl bg-red-50 dark:bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm border border-red-100 dark:border-red-500/20">
                      <X className="size-5" />
                    </button>
                  </SheetClose>
                </SheetHeader>

                <ScrollArea className="flex-1 p-6 no-scrollbar">
                  {cart.length === 0 ? (
                    <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
                      <div className="bg-slate-50 dark:bg-slate-800 p-10 rounded-[2.5rem] shadow-inner">
                        <ShoppingBag className="h-16 w-16 text-slate-200 dark:text-slate-700" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-xl font-black text-slate-900 dark:text-white">Cart is Empty</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-[200px]">Browse our catalog to add wholesale items.</p>
                      </div>
                      <Button onClick={() => setCartOpen(false)} className="rounded-2xl h-12 px-8 font-black bg-orange-500 text-white border-none shadow-lg">Start Shopping</Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div key={item.id} className="flex gap-4 p-4 rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm group hover:border-orange-100 dark:hover:border-orange-500/50 transition-all">
                          <div className="size-20 relative bg-slate-50 dark:bg-slate-700 rounded-2xl border border-slate-100 dark:border-slate-600 p-2 overflow-hidden shrink-0 group-hover:scale-105 transition-transform">
                            <Image src={item.imageUrl} alt={item.name} fill className="object-contain" />
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                            <div>
                              <p className="text-sm font-black text-slate-900 dark:text-white line-clamp-1 leading-tight">{item.name}</p>
                              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mt-1 uppercase tracking-widest">{item.packSize}</p>
                            </div>
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-black text-orange-600">₹{item.wholesalePrice} <span className="text-slate-400 dark:text-slate-500 text-[10px] font-medium tracking-normal ml-1">x {item.quantity}</span></p>
                              <button 
                                onClick={() => removeFromCart(item.id)}
                                className="p-2 text-slate-300 dark:text-slate-600 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all active:scale-90"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>

                {cart.length > 0 && (
                  <div className="p-8 border-t dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 space-y-6">
                    <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 p-4 rounded-2xl flex items-center gap-3">
                      <div className="bg-emerald-500 p-2 rounded-xl text-white">
                        <TrendingUp className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-[9px] font-black uppercase text-emerald-600 dark:text-emerald-400 tracking-widest">Wholesale Savings</p>
                        <p className="text-xs font-bold text-emerald-900 dark:text-emerald-100">Saving ₹{savings.toLocaleString()} on this order!</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-slate-500 dark:text-slate-400">Subtotal</span>
                        <span className="text-slate-900 dark:text-white">₹{subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-slate-500 dark:text-slate-400">GST (18%)</span>
                        <span className="text-slate-900 dark:text-white">₹{gst.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center pt-3 border-t dark:border-slate-700">
                        <div>
                          <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none mb-1">Total Payable</p>
                          <p className="text-2xl font-black text-orange-600 tracking-tighter">₹{total.toLocaleString()}</p>
                        </div>
                        <Button 
                          onClick={handlePlaceOrder}
                          className="h-14 px-8 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 text-white font-black text-sm shadow-xl shadow-orange-200 transition-all active:scale-95 gap-2"
                        >
                          <WhatsAppIcon className="h-5 w-5" /> Order Now
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>

          <div className="hidden lg:flex items-center gap-2 border-l dark:border-slate-800 pl-2 ml-2">
            <Button variant="ghost" size="icon" className="rounded-2xl border-none hover:bg-orange-500 hover:text-white transition-all group" onClick={() => setProfileOpen(true)}>
              <User className="h-5 w-5 text-slate-400 dark:text-slate-500 group-hover:text-white" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-2xl border-none hover:bg-orange-500 hover:text-white transition-all group" onClick={() => setSettingsOpen(true)}>
              <Settings className="h-5 w-5 text-slate-400 dark:text-slate-500 group-hover:text-white" />
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 pb-4 md:hidden">
        <div className="relative">
          <div className="flex w-full items-center rounded-2xl bg-slate-100 dark:bg-slate-900 h-11 px-4 shadow-inner border-2 border-transparent focus-within:border-orange-200 dark:focus-within:border-orange-500 focus-within:bg-white dark:focus-within:bg-slate-900 transition-all">
            <Search className="h-5 w-5 text-slate-400 dark:text-slate-500 mr-2" />
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-none focus:ring-0 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 outline-none" 
              placeholder="Search products..." 
            />
            <Mic 
              onClick={handleVoiceSearch}
              className={`h-5 w-5 cursor-pointer transition-all ${isListening ? 'text-orange-500 animate-pulse scale-125' : 'text-slate-400 dark:text-slate-500'}`} 
            />
          </div>
        </div>
      </div>

      {/* RETAILER PROFILE SHEET */}
      <Sheet open={isProfileOpen} onOpenChange={setProfileOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md border-none p-0 overflow-hidden rounded-l-[3rem] dark:bg-slate-900">
          <div className="h-full flex flex-col bg-white dark:bg-slate-900">
            <div className="bg-gradient-to-br from-orange-500 to-red-600 p-8 pb-16 relative">
              <SheetHeader className="text-white text-left">
                <div className="flex justify-between items-start">
                  <div>
                    <SheetTitle className="text-white text-2xl font-black">Retailer Profile</SheetTitle>
                    <SheetDescription className="text-white/80 font-medium">Verified Wholesale Partner</SheetDescription>
                  </div>
                  <SheetClose asChild>
                    <button className="p-2 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-all">
                      <X className="h-5 w-5" />
                    </button>
                  </SheetClose>
                </div>
              </SheetHeader>
              <div className="absolute -bottom-12 left-8 p-1 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl">
                <div className="size-24 rounded-[1.5rem] bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-400 font-black text-3xl">
                  {userProfile.name.split(' ').map((n: string) => n[0]).join('').substring(0,2).toUpperCase()}
                </div>
              </div>
            </div>
            <div className="flex-1 mt-16 px-8 space-y-8 overflow-y-auto pb-8 no-scrollbar">
              {isEditingProfile ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest">Name</label>
                    <input 
                      value={editForm.name} 
                      onChange={e => setEditForm({...editForm, name: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-2 mt-1 text-sm font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest">Business Name</label>
                    <input 
                      value={editForm.businessName} 
                      onChange={e => setEditForm({...editForm, businessName: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-2 mt-1 text-sm font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest">Email</label>
                    <input 
                      value={editForm.email} 
                      onChange={e => setEditForm({...editForm, email: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-2 mt-1 text-sm font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest">Phone</label>
                    <input 
                      value={editForm.phone} 
                      onChange={e => setEditForm({...editForm, phone: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-2 mt-1 text-sm font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest">GST Number</label>
                    <input 
                      value={editForm.gst} 
                      onChange={e => setEditForm({...editForm, gst: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-2 mt-1 text-sm font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                  
                  <div className="flex gap-2 pt-4">
                    <Button 
                      variant="outline" 
                      onClick={() => setIsEditingProfile(false)} 
                      className="flex-1 rounded-xl font-black text-xs uppercase"
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={() => {
                        updateProfile(editForm);
                        setIsEditingProfile(false);
                        toast({ title: "Profile Updated", description: "Your retailer details have been saved." });
                      }} 
                      className="flex-[2] rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase cursor-pointer"
                    >
                      Save Changes
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{userProfile.name}</h3>
                        <p className="text-xs font-black text-orange-600 dark:text-orange-400 uppercase tracking-widest bg-orange-50 dark:bg-orange-500/10 inline-block px-2 py-0.5 rounded">Verified Retailer</p>
                      </div>
                    </div>
                    
                    <div className="grid gap-4">
                      <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
                        <Store className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                        <div>
                          <p className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest">Business Name</p>
                          <p className="font-bold text-sm">{userProfile.businessName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
                        <Mail className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                        <div>
                          <p className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest">Registered Email</p>
                          <p className="font-bold text-sm">{userProfile.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
                        <Phone className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                        <div>
                          <p className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest">Contact Support</p>
                          <p className="font-bold text-sm">{userProfile.phone}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator className="dark:bg-slate-800" />

                  {/* RECENT ORDERS ACTIVITY */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-[0.2em]">Order Activity</h4>
                      <Link href="/retailer/order-history" onClick={() => setProfileOpen(false)} className="text-[10px] font-black text-orange-600 uppercase tracking-widest hover:underline">View All</Link>
                    </div>
                    <div className="space-y-3">
                      {orderHistory.length === 0 ? (
                        <p className="text-xs text-slate-500 font-medium text-center py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">No recent orders</p>
                      ) : (
                        orderHistory.slice(0, 2).map((order) => (
                          <Link 
                            href="/retailer/order-history" 
                            onClick={() => setProfileOpen(false)} 
                            key={order.id} 
                            className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-between group hover:border-orange-300 dark:hover:border-orange-500/50 transition-all cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <div className="size-10 rounded-xl bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center text-orange-600 dark:text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-all">
                                <Package className="h-5 w-5" />
                              </div>
                              <div>
                                <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">#{order.id}</p>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Completed</p>
                              </div>
                            </div>
                            <ChevronRight className="h-4 w-4 text-slate-300 dark:text-slate-600 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
                          </Link>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-[0.2em]">Verification</h4>
                    <div className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-500/10 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-500/20">
                      <ShieldCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                      <div>
                        <p className="text-sm font-bold text-emerald-900 dark:text-emerald-100">GST Verified Account</p>
                        <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">{userProfile.gst}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button 
                      size="sm" 
                      onClick={() => setIsEditingProfile(true)}
                      className="w-full h-11 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black text-xs uppercase tracking-widest transition-all hover:scale-[0.98]"
                    >
                      Edit Profile
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* APP SETTINGS SHEET */}
      <Sheet open={isSettingsOpen} onOpenChange={setSettingsOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md border-none p-0 overflow-hidden rounded-l-[3rem] dark:bg-slate-950">
          <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950">
            <SheetHeader className="p-8 bg-white dark:bg-slate-900 border-b dark:border-slate-800 flex flex-row items-center justify-between">
              <div className="text-left">
                <SheetTitle className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">App Settings</SheetTitle>
                <SheetDescription className="dark:text-slate-400">Configure your wholesale experience</SheetDescription>
              </div>
              <SheetClose asChild>
                <button className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-all">
                  <X className="h-5 w-5" />
                </button>
              </SheetClose>
            </SheetHeader>
            <div className="flex-1 p-8 space-y-8 overflow-y-auto no-scrollbar">
              <div className="space-y-6">
                {/* Toggles */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="size-10 bg-orange-50 dark:bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500">
                        <Bell className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-bold text-sm text-slate-900 dark:text-white">Notifications</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Order updates & alerts</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator className="dark:bg-slate-800" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="size-10 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-500">
                        <Moon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-bold text-sm text-slate-900 dark:text-white">Dark Mode</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Toggle interface theme</p>
                      </div>
                    </div>
                    <Switch 
                      checked={isDarkMode}
                      onCheckedChange={(checked) => setDarkMode(checked)}
                    />
                  </div>
                </div>

                {/* Preferences */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-6">
                  <h4 className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-[0.2em]">Preferences</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                      <div className="flex items-center gap-3">
                        <Zap className="h-4 w-4 text-orange-500" />
                        <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Currency</p>
                      </div>
                      <span className="text-xs font-black text-orange-600 dark:text-orange-400 px-3 py-1 bg-white dark:bg-slate-900 rounded-lg shadow-sm border dark:border-slate-700">INR (₹)</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                      <div className="flex items-center gap-3">
                        <LayoutGrid className="h-4 w-4 text-orange-500" />
                        <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Language</p>
                      </div>
                      <span className="text-xs font-black text-slate-400 dark:text-slate-500 px-3 py-1 bg-white dark:bg-slate-900 rounded-lg shadow-sm border dark:border-slate-700">English</span>
                    </div>
                  </div>
                </div>

                {/* Security */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
                  <h4 className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-[0.2em]">Security</h4>
                  <div className="grid gap-3">
                    <Button variant="outline" className="w-full h-12 rounded-2xl font-bold justify-start border-slate-100 dark:border-slate-800 hover:bg-orange-50 dark:hover:bg-orange-500/10 hover:text-orange-600 dark:hover:text-orange-400 transition-all group">
                      <ShieldCheck className="h-4 w-4 mr-2 text-slate-400 dark:text-slate-500 group-hover:text-orange-500" /> Change Token
                    </Button>
                    <Button variant="outline" className="w-full h-12 rounded-2xl font-bold justify-start border-slate-100 dark:border-slate-800 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 transition-all group">
                      <LogOut className="h-4 w-4 mr-2 text-slate-400 dark:text-slate-500 group-hover:text-red-500" /> Sign out devices
                    </Button>
                  </div>
                </div>
              </div>
              <div className="text-center space-y-2 pt-4">
                <p className="text-[10px] text-slate-300 dark:text-slate-600 font-black uppercase tracking-[0.3em]">BharatTrade v2.4.0 (Stable)</p>
                <p className="text-[9px] text-slate-400 dark:text-slate-500 font-medium">Logistics Powered by BharatTrade Network</p>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
