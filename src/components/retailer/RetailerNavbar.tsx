"use client"

import Link from "next/link";
import { Search, Store, Bell, Mic, Heart, ShoppingBag, Menu, User, Settings, LogOut, Package, LayoutGrid, MapPin, Phone, Mail, ShieldCheck, Moon, Zap, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

export function RetailerNavbar() {
  const wishlistCount = useStore((state) => state.wishlist.length);
  const cartCount = useStore((state) => state.cart.length);
  const merchantPoints = useStore((state) => state.merchantPoints);
  const searchQuery = useStore((state) => state.searchQuery);
  const setSearchQuery = useStore((state) => state.setSearchQuery);
  const isProfileOpen = useStore((state) => state.isProfileOpen);
  const setProfileOpen = useStore((state) => state.setProfileOpen);
  const isSettingsOpen = useStore((state) => state.isSettingsOpen);
  const setSettingsOpen = useStore((state) => state.setSettingsOpen);
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const notifications = [
    { id: 1, title: "Order Confirmed", desc: "Order #ORD-1001 has been confirmed by the wholesaler.", time: "2 mins ago" },
    { id: 2, title: "Price Drop", desc: "Amul Butter prices reduced for bulk orders!", time: "1 hour ago" },
    { id: 3, title: "New Inventory", desc: "Vadilal Ice Cream fresh stock arrived.", time: "4 hours ago" },
  ];

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-100">
      <div className="flex items-center px-4 py-4 justify-between gap-4 max-w-[1440px] mx-auto">
        <div className="flex items-center gap-4">
          <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
            <SheetTrigger asChild>
              <button className="p-2 hover:bg-orange-50 rounded-2xl lg:hidden text-slate-600 transition-colors">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="rounded-r-2xl border-none shadow-2xl p-0 overflow-hidden">
              <div className="flex flex-col h-full bg-white">
                <SheetHeader className="p-8 border-b bg-slate-50/50">
                  <SheetTitle className="flex items-center gap-3">
                    <div className="bg-gradient-to-br from-orange-500 to-red-600 p-2.5 rounded-2xl text-white shadow-xl shadow-orange-200">
                      <Store className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-black text-slate-900 tracking-tight">Wholesale<span className="text-orange-500">Mart</span></span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex-1 py-8 px-4 space-y-8 overflow-y-auto">
                  <div className="bg-orange-50 p-4 rounded-3xl border border-orange-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Award className="h-5 w-5 text-orange-500" />
                      <div>
                        <p className="text-[10px] font-black uppercase text-orange-400 leading-none mb-1">Merchant Points</p>
                        <p className="text-sm font-black text-orange-900">{merchantPoints}</p>
                      </div>
                    </div>
                    <Link href="/retailer/loyalty" onClick={closeSidebar} className="p-2 bg-white rounded-xl text-orange-500 shadow-sm">
                      <Zap className="h-4 w-4 fill-current" />
                    </Link>
                  </div>

                  <div className="space-y-1">
                    <p className="px-4 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Main Menu</p>
                    <Link href="/retailer/catalog" onClick={closeSidebar} className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-orange-50 text-slate-700 font-bold transition-all group">
                      <LayoutGrid className="h-5 w-5 text-orange-500 group-hover:scale-110 transition-transform" /> Catalog
                    </Link>
                    <Link href="/retailer/orders" onClick={closeSidebar} className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-orange-50 text-slate-700 font-bold transition-all group">
                      <Package className="h-5 w-5 text-orange-500 group-hover:scale-110 transition-transform" /> My Orders
                    </Link>
                    <Link href="/retailer/wishlist" onClick={closeSidebar} className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-orange-50 text-slate-700 font-bold transition-all group">
                      <Heart className="h-5 w-5 text-orange-500 group-hover:scale-110 transition-transform" /> Wishlist
                    </Link>
                  </div>
                  <div className="space-y-1 pt-6 border-t">
                    <p className="px-4 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Account</p>
                    <button onClick={() => { setProfileOpen(true); closeSidebar(); }} className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-orange-50 text-slate-700 font-bold transition-all text-left">
                      <User className="h-5 w-5 text-slate-400" /> My Profile
                    </button>
                    <button onClick={() => { setSettingsOpen(true); closeSidebar(); }} className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-orange-50 text-slate-700 font-bold transition-all text-left">
                      <Settings className="h-5 w-5 text-slate-400" /> Settings
                    </button>
                    <Link href="/" onClick={closeSidebar} className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-red-50 text-red-500 font-bold transition-all group">
                      <LogOut className="h-5 w-5 group-hover:translate-x-1 transition-transform" /> Logout
                    </Link>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
          
          <Link href="/retailer/catalog" className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-orange-500 to-red-600 p-2 rounded-2xl text-white shadow-lg shadow-orange-200">
              <Store className="h-5 w-5" />
            </div>
            <h1 className="text-xl font-black tracking-tight text-slate-900 hidden sm:block">Wholesale<span className="text-orange-500">Mart</span></h1>
          </Link>
        </div>

        <div className="flex-1 max-w-lg hidden md:block">
          <div className="relative">
            <div className="flex w-full items-center rounded-2xl bg-slate-100 border-2 border-transparent focus-within:border-orange-200 focus-within:bg-white transition-all h-12 px-4 shadow-inner">
              <Search className="h-5 w-5 text-slate-400 mr-2" />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-none focus:ring-0 text-sm placeholder:text-slate-400 font-medium outline-none" 
                placeholder="Search brands, products..." 
              />
              <Mic className="h-5 w-5 text-slate-400 cursor-pointer hover:text-orange-500 transition-colors" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 bg-orange-50 px-3 py-1.5 rounded-2xl border border-orange-100 mr-2">
            <Award className="h-4 w-4 text-orange-500" />
            <span className="text-xs font-black text-orange-700">{merchantPoints}</span>
          </div>

          <Link href="/retailer/wishlist">
            <Button variant="ghost" size="icon" className="rounded-2xl relative hover:bg-orange-50 hover:text-orange-500 transition-all border-none">
              <Heart className={`h-6 w-6 ${wishlistCount > 0 ? 'fill-primary text-primary' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white border-2 border-white">
                  {wishlistCount}
                </span>
              )}
            </Button>
          </Link>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-2xl relative hover:bg-orange-50 hover:text-orange-500 transition-all border-none">
                <Bell className="h-6 w-6" />
                {notifications.length > 0 && (
                  <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white border-2 border-white">
                    {notifications.length}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0 rounded-3xl border-none shadow-2xl overflow-hidden mt-2" align="end">
              <div className="bg-gradient-to-r from-orange-500 to-red-600 p-4">
                <h3 className="text-white font-black text-sm">Notifications</h3>
                <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest mt-1">{notifications.length} New Updates Today</p>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {notifications.map((notif) => (
                  <div key={notif.id} className="p-4 border-b hover:bg-slate-50 transition-colors cursor-pointer">
                    <p className="text-sm font-black text-slate-900">{notif.title}</p>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{notif.desc}</p>
                    <p className="text-[10px] text-orange-500 font-bold uppercase mt-2">{notif.time}</p>
                  </div>
                ))}
              </div>
              <button className="w-full py-3 text-xs font-black text-slate-400 hover:text-orange-500 transition-colors bg-slate-50/50">
                Clear All Notifications
              </button>
            </PopoverContent>
          </Popover>

          <Link href="/retailer/cart">
            <Button variant="ghost" size="icon" className="rounded-2xl relative hover:bg-orange-50 hover:text-orange-500 transition-all border-none">
              <ShoppingBag className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white border-2 border-white">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>

          <div className="hidden lg:flex items-center gap-2 border-l pl-2 ml-2">
            <Button variant="ghost" size="icon" className="rounded-2xl border-none" onClick={() => setProfileOpen(true)}>
              <User className="h-5 w-5 text-slate-400" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-2xl border-none" onClick={() => setSettingsOpen(true)}>
              <Settings className="h-5 w-5 text-slate-400" />
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 pb-4 md:hidden">
        <div className="relative">
          <div className="flex w-full items-center rounded-2xl bg-slate-100 h-11 px-4 shadow-inner border-2 border-transparent focus-within:border-orange-200 focus-within:bg-white transition-all">
            <Search className="h-5 w-5 text-slate-400 mr-2" />
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-none focus:ring-0 text-sm placeholder:text-slate-400 outline-none" 
              placeholder="Search products..." 
            />
            <Mic className="h-5 w-5 text-slate-400" />
          </div>
        </div>
      </div>

      {/* RETAILER PROFILE SHEET */}
      <Sheet open={isProfileOpen} onOpenChange={setProfileOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md border-none p-0 overflow-hidden">
          <div className="h-full flex flex-col bg-white">
            <div className="bg-gradient-to-br from-orange-500 to-red-600 p-8 pb-16 relative">
              <SheetHeader className="text-white text-left">
                <SheetTitle className="text-white text-2xl font-black">Merchant Profile</SheetTitle>
                <SheetDescription className="text-white/80 font-medium">Verified Wholesale Partner</SheetDescription>
              </SheetHeader>
              <div className="absolute -bottom-12 left-8 p-1 bg-white rounded-3xl shadow-2xl">
                <div className="size-24 rounded-[1.5rem] bg-orange-100 flex items-center justify-center text-orange-600 font-black text-3xl">RK</div>
              </div>
            </div>
            <div className="flex-1 mt-16 px-8 space-y-8 overflow-y-auto pb-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Rajesh Kumar</h3>
                    <p className="text-xs font-black text-orange-600 uppercase tracking-widest bg-orange-50 inline-block px-2 py-0.5 rounded">Super Merchant</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Merchant Credits</p>
                    <p className="text-2xl font-black text-orange-600">{merchantPoints}</p>
                  </div>
                </div>
                
                <div className="grid gap-4">
                  <div className="flex items-center gap-4 text-slate-600">
                    <Store className="h-5 w-5 text-slate-400" />
                    <div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Business Name</p>
                      <p className="font-bold text-sm">BharatTrade Wholesale Pvt Ltd</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-slate-600">
                    <Mail className="h-5 w-5 text-slate-400" />
                    <div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Registered Email</p>
                      <p className="font-bold text-sm">rajesh.kumar@bharattrade.in</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-slate-600">
                    <Phone className="h-5 w-5 text-slate-400" />
                    <div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Contact Support</p>
                      <p className="font-bold text-sm">+91 98765 43210</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-slate-600">
                    <MapPin className="h-5 w-5 text-slate-400" />
                    <div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Warehouse Address</p>
                      <p className="font-bold text-sm">Sagar, Madhya Pradesh, India</p>
                    </div>
                  </div>
                </div>
              </div>
              <Separator />
              <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Verification Status</h4>
                <div className="flex items-center gap-3 bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
                  <ShieldCheck className="h-6 w-6 text-emerald-600" />
                  <div>
                    <p className="text-sm font-bold text-emerald-900">GST Verified Account</p>
                    <p className="text-[10px] text-emerald-600 font-bold">23AAAAA0000A1Z5</p>
                  </div>
                </div>
              </div>
              <Button className="w-full h-14 rounded-2xl bg-slate-900 font-black text-sm uppercase tracking-widest mt-auto text-white border-none">Edit Profile Details</Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      <Sheet open={isSettingsOpen} onOpenChange={setSettingsOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md border-none p-0 overflow-hidden">
          <div className="h-full flex flex-col bg-slate-50">
            <SheetHeader className="p-8 bg-white border-b">
              <SheetTitle className="text-2xl font-black tracking-tight">App Settings</SheetTitle>
              <SheetDescription>Configure your wholesale experience</SheetDescription>
            </SheetHeader>
            <div className="flex-1 p-8 space-y-8 overflow-y-auto">
              <div className="space-y-6">
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="size-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
                        <Bell className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">Notifications</p>
                        <p className="text-[10px] text-slate-400 font-medium">Order updates & price alerts</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="size-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
                        <Moon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">Dark Mode</p>
                        <p className="text-[10px] text-slate-400 font-medium">Switch to darker theme</p>
                      </div>
                    </div>
                    <Switch />
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-6">
                  <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Preferences</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-slate-700">Display Currency</p>
                      <span className="text-xs font-black text-orange-600">INR (₹)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-slate-700">Language</p>
                      <span className="text-xs font-black text-slate-400">English (IN)</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
                  <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Security</h4>
                  <Button variant="outline" className="w-full h-12 rounded-xl font-bold justify-start border-slate-100 hover:bg-slate-50">Change Password</Button>
                  <Button variant="outline" className="w-full h-12 rounded-xl font-bold justify-start border-slate-100 hover:bg-slate-50">Two-Factor Auth</Button>
                </div>
              </div>
              <p className="text-center text-[10px] text-slate-300 font-black uppercase tracking-[0.3em]">BharatTrade v2.4.0 (Stable)</p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
