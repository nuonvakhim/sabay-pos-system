import React, { useState, useEffect, useRef } from "react";
import { 
  Check, 
  Smartphone, 
  WifiOff, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  ChevronRight, 
  ShieldCheck, 
  ArrowRight, 
  Utensils, 
  ShoppingBag, 
  Receipt, 
  HelpCircle,
  Plus,
  Trash2,
  CheckCircle,
  Star,
  Users,
  Languages,
  BadgeAlert,
  Maximize2,
  Minimize2
} from "lucide-react";
import { TRANSLATIONS } from "./Translations";
import { DemoLead } from "../types";
import { CAMBODIA_PROVINCES } from "../data";

interface LandingPageProps {
  language: "en" | "kh";
  setLanguage: (lang: "en" | "kh") => void;
  onAddLead: (lead: Omit<DemoLead, "id" | "timestamp" | "status" | "source">) => void;
  activeHighlight: string | null;
  setActiveHighlight: (id: string | null) => void;
  onSwitchToPOS?: () => void;
}

export default function LandingPage({
  language,
  setLanguage,
  onAddLead,
  activeHighlight,
  setActiveHighlight,
  onSwitchToPOS
}: LandingPageProps) {
  const t = TRANSLATIONS[language];

  // Section refs for interactive strategist scrolling
  const heroRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const calculatorRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const demoFormRef = useRef<HTMLDivElement>(null);

  // Scroll matching to highlight flags
  useEffect(() => {
    if (!activeHighlight) return;
    const targetRef = 
      activeHighlight === "hero" ? heroRef :
      activeHighlight === "trust" ? trustRef :
      activeHighlight === "features" ? featuresRef :
      activeHighlight === "calculator" ? calculatorRef :
      activeHighlight === "faq" ? faqRef :
      activeHighlight === "demoForm" ? demoFormRef : null;

    if (targetRef && targetRef.current) {
      targetRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      const timer = setTimeout(() => {
        setActiveHighlight(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [activeHighlight, setActiveHighlight]);

  // Lead Form State
  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [businessType, setBusinessType] = useState<"restaurant" | "retail" | "other">("restaurant");
  const [province, setProvince] = useState("Phnom Penh");
  const [formSubmitted, setFormSubmitted] = useState(false);

  // ROI Calculator State
  const [monthlyRevenue, setMonthlyRevenue] = useState(4500);
  const [weeklyHours, setWeeklyHours] = useState(8);

  // POS Cashier Demo Interactive Simulator State
  const [posMode, setPosMode] = useState<"cafe" | "mart">("cafe");
  const [cart, setCart] = useState<{ id: string; name: string; nameKh: string; price: number; qty: number }[]>([]);
  const [paymentStep, setPaymentStep] = useState<"idle" | "qr" | "success">("idle");
  const [receiptNumber, setReceiptNumber] = useState(1);
  const [isFullscreenPOS, setIsFullscreenPOS] = useState(false);

  // Real-time fake popup notification simulator to trigger social proof
  const [signupNotifications, setSignupNotifications] = useState<{ name: string; type: string; prov: string } | null>(null);

  const [cafeItems, setCafeItems] = useState([
    { id: "c1", name: "Ice Cafe Latte", nameKh: "កាហ្វេឡាតេទឹកកក", price: 2.50 },
    { id: "c2", name: "Phnom Penh Noodle Soup", nameKh: "គុយទាវភ្នំពេញ", price: 3.80 },
    { id: "c3", name: "Passion Cream Tea", nameKh: "តែផាសិនឡាតេ", price: 2.20 },
    { id: "c4", name: "Butter Croissant", nameKh: "នំបុ័ងក្រូសង់", price: 1.70 }
  ]);

  const [martItems, setMartItems] = useState([
    { id: "m1", name: "Jasmine Rice 1kg", nameKh: "អង្ករផ្កាម្លិះ ១គីឡូ", price: 1.50 },
    { id: "m2", name: "Angkor Beer (Can)", nameKh: "ស្រាបៀរអង្គរ កំប៉ុង", price: 0.70 },
    { id: "m3", name: "Shampoo 350ml", nameKh: "សាប៊ូកក់សក់ ៣៥០មល", price: 4.20 },
    { id: "m4", name: "Instant Cup Noodle", nameKh: "មីកំប៉ុង", price: 0.55 }
  ]);

  const [isAddingItem, setIsAddingItem] = useState(false);
  const [newItemName, setNewItemName] = useState("");
  const [newItemNameKh, setNewItemNameKh] = useState("");
  const [newItemPrice, setNewItemPrice] = useState("");

  const activeItems = posMode === "cafe" ? cafeItems : martItems;

  // Real-time notification simulator effect
  useEffect(() => {
    const alerts = [
      { name: "Coffee Central", type: "Cafe & Bakery", prov: "Phnom Penh (Toul Kork)" },
      { name: "Sok Leap Minimart", type: "Retail Store", prov: "Sihanoukville" },
      { name: "The Siem Reap Oasis", type: "Boutique Hotel Cafe", prov: "Siem Reap" },
      { name: "Mega Mart Express", type: "Mart Group", prov: "Battambang" },
      { name: "Sreysor Fashion", type: "Clothing Boutique", prov: "Phnom Penh (BKK1)" },
    ];

    const interval = setInterval(() => {
      const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
      setSignupNotifications(randomAlert);

      // Hide after 5 seconds
      const hideTimer = setTimeout(() => {
        setSignupNotifications(null);
      }, 5000);

      return () => clearTimeout(hideTimer);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  // POS Add to Cart
  const handleAddToCart = (item: { id: string; name: string; nameKh: string; price: number }) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const handleUpdateQty = (itemId: string, increment: boolean) => {
    setCart(prev => {
      return prev.map(i => {
        if (i.id === itemId) {
          const newQty = increment ? i.qty + 1 : i.qty - 1;
          return { ...i, qty: newQty };
        }
        return i;
      }).filter(i => i.qty > 0);
    });
  };

  const cartTotalUSD = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
  const EXCHANGE_RATE = 4100;
  const cartTotalKHR = cartTotalUSD * EXCHANGE_RATE;

  // Handle Free Demo Submit
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !ownerName || !phoneNumber) return;
    
    onAddLead({
      businessName,
      ownerName,
      phoneNumber,
      businessType,
      province
    });
    setFormSubmitted(true);
  };

  // Reset Lead Form
  const handleResetForm = () => {
    setBusinessName("");
    setOwnerName("");
    setPhoneNumber("");
    setFormSubmitted(false);
  };

  // Interactive Live POS Payment simulation
  const handleProcessPayment = () => {
    if (cart.length === 0) return;
    setPaymentStep("qr");
  };

  const handleConfirmMockPayment = () => {
    setPaymentStep("success");
  };

  const handleResetPaymentDemo = () => {
    setCart([]);
    setPaymentStep("idle");
    setReceiptNumber(prev => prev + 1);
  };

  // Active highlighted class builder
  const highlightClass = (id: string) => {
    return activeHighlight === id 
      ? "ring-4 ring-amber-500 animate-pulse transition-all duration-300 rounded-xl"
      : "transition-all duration-300";
  };

  // Immersive POS cashier screen builder
  const renderCashierSimulator = (isFullscreenMode: boolean) => {
    return (
      <div className={`bg-slate-950 rounded-[18px] overflow-hidden border border-slate-800 transition-all flex flex-col justify-between ${isFullscreenMode ? "w-full h-full max-h-full" : "h-96 sm:h-[450px]"}`} id={isFullscreenMode ? "fullscreen-cashier-screen" : "inline-cashier-screen"}>
        
        {/* Cashier Screen Header */}
        <div className="bg-slate-900 px-4 py-3.5 flex items-center justify-between border-b border-slate-800 flex-shrink-0">
          <div className="flex items-center space-x-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></div>
            <span className="text-xs font-mono font-bold tracking-wider text-blue-400">REGISTER #01</span>
            {isFullscreenMode && (
              <span className="text-[10px] sm:text-xs text-slate-500 uppercase font-mono font-semibold ml-2 hidden sm:inline">• IMMERSIVE EXPERIMENTAL LIVE SANDBOX</span>
            )}
          </div>
          <div className="flex items-center space-x-2.5">
            <button 
              onClick={() => { setPosMode("cafe"); setCart([]); }} 
              className={`px-3 py-1.5 text-[10px] sm:text-xs font-bold rounded-lg flex items-center space-x-1.5 transition ${posMode === "cafe" ? "bg-blue-600 text-white shadow" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}
            >
              <Utensils className="w-3.5 h-3.5" />
              <span>{language === "en" ? "Cafe" : "ហាងកាហ្វេ"}</span>
            </button>
            <button 
              onClick={() => { setPosMode("mart"); setCart([]); }}
              className={`px-3 py-1.5 text-[10px] sm:text-xs font-bold rounded-lg flex items-center space-x-1.5 transition ${posMode === "mart" ? "bg-blue-600 text-white shadow" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{language === "en" ? "Mart" : "ម៉ាត"}</span>
            </button>
            
            <span className="text-slate-700 text-xs px-1 select-none">|</span>
            
            {isFullscreenMode ? (
              <button
                onClick={() => setIsFullscreenPOS(false)}
                className="p-1 px-2.5 text-slate-300 hover:text-white bg-slate-800 hover:bg-red-900/40 transition rounded-lg text-xs font-extrabold flex items-center space-x-1"
                title={language === "en" ? "Exit Fullscreen" : "បិទពេញអេក្រង់"}
              >
                <Minimize2 className="w-3.5 h-3.5" />
                <span className="text-[10px] hidden sm:inline">{language === "en" ? "CLOSE" : "បិទ"}</span>
              </button>
            ) : (
              <button
                onClick={() => setIsFullscreenPOS(true)}
                className="p-1 px-2.5 text-blue-400 hover:text-white hover:bg-blue-950/40 border border-blue-900/25 transition rounded-lg text-xs font-extrabold flex items-center space-x-1 animate-pulse"
                title={language === "en" ? "Expand simulator to Fullscreen" : "ពង្រីកពេញអេក្រង់"}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="text-[10px] hidden sm:inline">{language === "en" ? "EXPAND" : "ពង្រីក"}</span>
              </button>
            )}
          </div>
        </div>

        {/* Cashier Screen Body (Grid layout like active POS) */}
        <div className="grid grid-cols-12 flex-grow overflow-hidden bg-slate-950 text-slate-200">
          {/* Left Side: Product Menu Grid / Add Custom Item Form */}
          <div className="col-span-7 p-3 border-r border-slate-800 flex flex-col justify-between overflow-hidden">
            {isAddingItem ? (
              <div className="flex flex-col justify-between h-full bg-slate-900/60 p-3 text-left rounded-xl border border-slate-800/80 animate-fade-in overflow-y-auto">
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-850">
                    <span className="text-xs font-bold text-slate-200">
                      {language === "en" ? "Add Custom Item" : "បន្ថែមទំនិញថ្មី"}
                    </span>
                    <button
                      onClick={() => {
                        setIsAddingItem(false);
                        setNewItemName("");
                        setNewItemNameKh("");
                        setNewItemPrice("");
                      }}
                      className="text-slate-400 hover:text-white text-xs font-bold px-1.5 py-0.5 rounded transition"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <label className="block text-[9px] text-slate-400 font-bold mb-0.5 uppercase tracking-wider">
                        {language === "en" ? "Name (English) *" : "ឈ្មោះ (អង់គ្លេស) *"}
                      </label>
                      <input
                        type="text"
                        value={newItemName}
                        onChange={(e) => setNewItemName(e.target.value)}
                        placeholder="e.g. Avocado Shake"
                        className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 focus:border-blue-500 outline-none text-slate-105"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] text-slate-400 font-bold mb-0.5 uppercase tracking-wider">
                        {language === "en" ? "Name (Khmer - Optional)" : "ឈ្មោះ (ខ្មែរ - មិនបង្ខំ)"}
                      </label>
                      <input
                        type="text"
                        value={newItemNameKh}
                        onChange={(e) => setNewItemNameKh(e.target.value)}
                        placeholder="e.g. ទឹកក្រឡុកបឺរ"
                        className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 focus:border-blue-500 outline-none text-slate-105"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] text-slate-400 font-bold mb-0.5 uppercase tracking-wider">
                        {language === "en" ? "Price USD ($) *" : "តម្លៃដុល្លារ ($) *"}
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0.05"
                        value={newItemPrice}
                        onChange={(e) => setNewItemPrice(e.target.value)}
                        placeholder="1.50"
                        className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 focus:border-blue-500 outline-none text-slate-105"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-850 flex space-x-2 mt-3">
                  <button
                    onClick={() => {
                      setIsAddingItem(false);
                      setNewItemName("");
                      setNewItemNameKh("");
                      setNewItemPrice("");
                    }}
                    className="w-1/2 py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded text-[10px] font-bold transition text-center"
                  >
                    {language === "en" ? "Cancel" : "បោះបង់"}
                  </button>
                  <button
                    onClick={() => {
                      if (!newItemName.trim() || !newItemPrice) return;
                      const priceNum = parseFloat(newItemPrice);
                      if (isNaN(priceNum) || priceNum <= 0) return;

                      const newItemId = posMode === "cafe" 
                        ? `c-custom-${Date.now()}` 
                        : `m-custom-${Date.now()}`;

                      const itemToRegister = {
                        id: newItemId,
                        name: newItemName.trim(),
                        nameKh: newItemNameKh.trim() || newItemName.trim(),
                        price: priceNum
                      };

                      if (posMode === "cafe") {
                        setCafeItems(prev => [...prev, itemToRegister]);
                      } else {
                        setMartItems(prev => [...prev, itemToRegister]);
                      }

                      // Reset
                      setIsAddingItem(false);
                      setNewItemName("");
                      setNewItemNameKh("");
                      setNewItemPrice("");
                    }}
                    className="w-1/2 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-[10px] font-bold transition text-center"
                  >
                    {language === "en" ? "Save Item" : "រក្សាទុក"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col justify-between h-full overflow-hidden">
                <div className="flex-grow overflow-y-auto pr-0.5 custom-scrollbar text-left flex flex-col min-h-0">
                  <div className="flex justify-between items-center mb-2.5">
                    <p className="text-[10px] uppercase font-mono font-bold text-slate-500 tracking-wider">
                      {posMode === "cafe" ? (language === "en" ? "Interactive Menu" : "មុខម្ហូប និងភេសជ្ជៈ") : (language === "en" ? "Retail Goods" : "មុខទំនិញលក់រាយ")}
                    </p>
                    <button
                      onClick={() => setIsAddingItem(true)}
                      className="text-[9px] sm:text-[10px] bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-2 py-1 rounded-lg flex items-center space-x-1 shadow-sm transition active:scale-95 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>{language === "en" ? "Add Item" : "ថែមទំនិញ"}</span>
                    </button>
                  </div>
                  <div className={`grid gap-2 overflow-y-auto ${isFullscreenMode ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4" : "grid-cols-2"}`}>
                    {activeItems.map(item => (
                      <button
                        key={item.id}
                        onClick={() => handleAddToCart(item)}
                        className="bg-slate-900 border border-slate-800 text-left p-2.5 rounded-xl hover:border-blue-500 hover:bg-slate-800/50 transition active:scale-95 flex flex-col justify-between h-[76px]"
                      >
                        <span className="text-xs font-bold block truncate text-slate-100">{language === "en" ? item.name : item.nameKh}</span>
                        <div className="flex justify-between items-center mt-1.5">
                          <span className="text-xs text-blue-400 font-mono font-bold">${item.price.toFixed(2)}</span>
                          <div className="bg-blue-950/40 p-0.5 rounded-md text-blue-400">
                            <Plus className="w-3 h-3" />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-[9px] text-slate-550 bg-slate-900/40 p-2 rounded-lg italic text-center mt-2 flex-shrink-0">
                  💡 {language === "en" ? "Click items above to build order" : "ចុចលើទំនិញខាងលើ ដើម្បីបង្កើតបញ្ជីលក់"}
                </p>
              </div>
            )}
          </div>

          {/* Right Side: Active Cart Ticket */}
          <div className="col-span-5 flex flex-col bg-slate-900 justify-between overflow-hidden">
            <div className="flex flex-col h-full justify-between min-h-0">
              {/* Ticket Header & Scroll details */}
              <div className="p-3 border-b border-slate-850">
                <div className="flex justify-between text-[11px] font-bold text-slate-300">
                  <span>{language === "en" ? "Ticket" : "បញ្ជីលក់"} #{receiptNumber}</span>
                  <span className="font-mono text-blue-400">USD/KHR</span>
                </div>
              </div>

              {/* Items Scroll container */}
              <div className="p-2 overflow-y-auto flex-grow space-y-1.5 custom-scrollbar min-h-0">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-3 text-slate-500 space-y-2 mt-4">
                    <Receipt className="w-5 h-5 text-slate-600" />
                    <span className="text-[10px] font-medium leading-tight text-center">
                      {language === "en" ? "Cart is empty." : "បញ្ជីទទេ"}
                    </span>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center bg-slate-950/40 p-1.5 rounded-lg border border-slate-800/40">
                      <div className="flex-grow min-w-0 pr-1 text-left">
                        <span className="text-[10px] font-semibold block truncate text-slate-200">
                          {language === "en" ? item.name : item.nameKh}
                        </span>
                        <span className="text-[9px] text-blue-400/80 font-mono font-medium">${item.price.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 flex-shrink-0">
                        <button 
                          onClick={() => handleUpdateQty(item.id, false)}
                          className="w-4 h-4 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] rounded flex items-center justify-center font-bold"
                        >
                          -
                        </button>
                        <span className="text-[10px] font-mono font-bold w-3 text-center">{item.qty}</span>
                        <button 
                          onClick={() => handleUpdateQty(item.id, true)}
                          className="w-4 h-4 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] rounded flex items-center justify-center font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Total Calculations */}
              <div className="p-3 bg-slate-950 border-t border-slate-850 text-right space-y-0.5 flex-shrink-0">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] text-slate-400">{language === "en" ? "Total USD" : "សរុប (USD)"}</span>
                  <span className="text-sm font-bold font-mono text-blue-400">${cartTotalUSD.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-[9px] text-slate-500">{language === "en" ? "To Riel" : "សរុប (រៀល)"}</span>
                  <span className="text-xs font-bold font-mono text-amber-500">
                    {cartTotalKHR.toLocaleString()} KHR
                  </span>
                </div>
              </div>
            </div>

            {/* Cart Trigger Action */}
            <button 
              onClick={handleProcessPayment}
              disabled={cart.length === 0}
              className={`w-full py-3.5 text-xs font-bold text-center flex items-center justify-center space-x-1.5 transition flex-shrink-0 ${cart.length > 0 ? "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer" : "bg-slate-800 text-slate-500 cursor-not-allowed"}`}
            >
              <Receipt className="w-3.5 h-3.5" />
              <span>{language === "en" ? "Pay with KHQR" : "បង់ប្រាក់តាម KHQR"}</span>
            </button>
          </div>
        </div>

        {/* Mock Interlocking KHQR overlay simulator screen */}
        {paymentStep === "qr" && (
          <div className="absolute inset-0 bg-slate-950/95 flex flex-col justify-between p-4 z-20 animate-fade-in">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span className="text-xs font-bold text-slate-200">
                {language === "en" ? "ABA Pay - Dynamic KHQR" : "ABA Pay - ស្កែនគណនី"}
              </span>
              <button 
                onClick={() => setPaymentStep("idle")}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                ✕
              </button>
            </div>

            {/* The QR Code Card representation */}
            <div className="flex flex-col items-center justify-center py-2 text-center text-white">
              
              {/* KHQR design wrapper */}
              <div className="bg-red-600 rounded-xl p-3 w-40 flex flex-col items-center justify-center shadow-lg border border-red-500">
                <div className="bg-white p-2 rounded-lg flex flex-col items-center">
                  {/* Simulated QR Code graphic using small grid container */}
                  <div className="grid grid-cols-5 gap-1 w-20 h-20 bg-slate-100 p-1 rounded">
                    <div className="bg-black rounded-sm"></div>
                    <div className="bg-black rounded-sm"></div>
                    <div className="bg-slate-100"></div>
                    <div className="bg-black rounded-sm"></div>
                    <div className="bg-black rounded-sm"></div>
                    
                    <div className="bg-slate-100"></div>
                    <div className="bg-black rounded-sm"></div>
                    <div className="bg-black rounded-sm"></div>
                    <div className="bg-slate-100"></div>
                    <div className="bg-black rounded-sm"></div>

                    <div className="bg-black rounded-sm"></div>
                    <div className="bg-slate-100"></div>
                    <div className="bg-black rounded-sm"></div>
                    <div className="bg-black rounded-sm"></div>
                    <div className="bg-white"></div>

                    <div className="bg-black rounded-sm"></div>
                    <div className="bg-black rounded-sm"></div>
                    <div className="bg-slate-100"></div>
                    <div className="bg-black rounded-sm"></div>
                    <div className="bg-black rounded-sm"></div>

                    <div className="bg-black rounded-sm"></div>
                    <div className="bg-slate-100"></div>
                    <div className="bg-black rounded-sm"></div>
                    <div className="bg-slate-100"></div>
                    <div className="bg-black rounded-sm"></div>
                  </div>
                  
                  {/* Inner small KHQR insignia */}
                  <span className="block text-[8px] font-black text-red-600 font-mono tracking-wider mt-1">KHQR</span>
                </div>
                <span className="text-[10px] font-black tracking-wide text-white font-sans mt-2">SABAY POS MERCHANT</span>
              </div>

              {/* Displaying dynamic price to scan */}
              <p className="text-sm font-bold text-slate-100 mt-2.5">
                ${cartTotalUSD.toFixed(2)} <span className="text-slate-400 font-normal">({cartTotalKHR.toLocaleString()} KHR)</span>
              </p>
              
              <div className="flex items-center space-x-1.5 mt-2 text-[10px] font-bold text-amber-400 bg-amber-950/40 px-2.5 py-1 rounded-full border border-amber-900/35 block">
                <span className="animate-pulse">{language === "en" ? "Waiting for ABA Pay tap..." : "កំពុងរង់ចាំការបង់ប្រាក់..."}</span>
              </div>
            </div>

            {/* Simulator Action to Trigger Completion */}
            <button
              onClick={handleConfirmMockPayment}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition active:scale-95 cursor-pointer"
            >
              ⚡ {language === "en" ? "Simulate Customer ABA Pay Tap" : "សាកល្បងអតិថិជនស្កែនជោគជ័យ"}
            </button>
          </div>
        )}

        {/* Successful payment print slip simulation */}
        {paymentStep === "success" && (
          <div className="absolute inset-0 bg-slate-950/95 flex flex-col justify-between p-4 z-20 animate-fade-in text-center text-white overflow-y-auto">
            <div className="flex-grow flex flex-col justify-center items-center space-y-3 py-2">
              <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <h4 className="text-sm font-extrabold tracking-tight text-white mb-1 flex-shrink-0">
                {language === "en" ? "Payment Completed!" : "ការទូទាត់ជោគជ័យ!"}
              </h4>
              <div className="bg-slate-900 p-3 rounded-xl max-w-xs w-full text-left font-mono text-[9px] text-slate-300 leading-relaxed border border-slate-800 shadow-xl">
                <p className="text-center font-bold text-xs text-white">SABAY POS TICKET</p>
                <p className="text-center text-[8px] text-slate-500 mb-2">*******************************</p>
                <div className="flex justify-between">
                  <span>Date/Time:</span>
                  <span>2026-05-22 13:21</span>
                </div>
                <div className="flex justify-between">
                  <span>Ticket Reference:</span>
                  <span>#0000{receiptNumber}</span>
                </div>
                <p className="text-[8px] text-slate-550 my-1">-------------------------------</p>
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between text-slate-200">
                    <span>{item.qty}x {language === "en" ? item.name : item.nameKh}</span>
                    <span>${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
                <p className="text-[8px] text-slate-550 my-1">-------------------------------</p>
                <div className="flex justify-between font-bold text-white text-[10px]">
                  <span>TOTAL US DOLLAR:</span>
                  <span className="text-blue-400">${cartTotalUSD.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-slate-400 text-[10px]">
                  <span>TOTAL KHMER RIEL:</span>
                  <span className="text-amber-500">{cartTotalKHR.toLocaleString()} KHR</span>
                </div>
                <p className="text-center text-[8px] text-slate-500 mt-2">*******************************</p>
                <div className="flex items-center justify-center space-x-1.5 text-[8.5px] text-blue-400 mt-1">
                  <CheckCircle className="w-3.5 h-3.5 text-blue-400" />
                  <span>PAID VIA KHQR (ABA AUTO-CONFIRM)</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleResetPaymentDemo}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition uppercase tracking-wider flex-shrink-0 cursor-pointer"
            >
              {language === "en" ? "Start New Order" : "ចាប់ផ្តើមការលក់ថ្មី"}
            </button>
          </div>
        )}

      </div>
    );
  };

  return (
    <div className="relative bg-slate-50 min-h-screen text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900 pb-16">
      
      {/* Real-time floating lead notification */}
      {signupNotifications && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm bg-white border border-slate-200 rounded-xl shadow-2xl p-4 flex items-center space-x-3 animate-bounce">
          <div className="bg-blue-100 text-blue-700 p-2 rounded-lg">
            <Check className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-mono">Demo Booked Live ⚡</p>
            <p className="text-xs text-slate-800 font-medium font-sans">
              <strong>{signupNotifications.name}</strong> ({signupNotifications.type})
            </p>
            <p className="text-xs text-blue-600 font-sans">{signupNotifications.prov}</p>
          </div>
        </div>
      )}

      {/* Landing Page Header */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-100 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
                <div className="w-5 h-5 border-2 border-white rounded-sm rotate-45"></div>
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-slate-850">Sabay<span className="text-blue-600">POS</span></span>
                <span className="block text-[9px] text-slate-400 -mt-1 tracking-wider uppercase font-mono font-bold">Cambodia SME Hub</span>
              </div>
            </div>

            {/* Nav Menu */}
            <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
              <a href="#features" className="hover:text-blue-600 transition" onClick={(e) => {
                e.preventDefault();
                featuresRef.current?.scrollIntoView({ behavior: "smooth" });
              }}>{t.navFeatures}</a>
              <a href="#industries" className="hover:text-blue-600 transition" onClick={(e) => {
                e.preventDefault();
                featuresRef.current?.scrollIntoView({ behavior: "smooth" });
              }}>{t.navIndustries}</a>
              <a href="#calculator" className="hover:text-blue-600 transition" onClick={(e) => {
                e.preventDefault();
                calculatorRef.current?.scrollIntoView({ behavior: "smooth" });
              }}>{t.navCalculator}</a>
              <a href="#faq" className="hover:text-blue-600 transition" onClick={(e) => {
                e.preventDefault();
                faqRef.current?.scrollIntoView({ behavior: "smooth" });
              }}>{t.navFaq}</a>
            </nav>

            {/* Quick Actions */}
            <div className="flex items-center space-x-4">
              {/* Language Switcher */}
              <div className="bg-slate-100 p-1 rounded-lg flex space-x-1" id="lang-toggle">
                <button 
                  onClick={() => setLanguage("en")}
                  className={`px-2.5 py-1 text-xs font-bold rounded-md flex items-center space-x-1.5 transition ${language === "en" ? "bg-white text-blue-700 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
                >
                  <span className="text-sm">🇺🇸</span>
                  <span>EN</span>
                </button>
                <button 
                  onClick={() => setLanguage("kh")}
                  className={`px-2.5 py-1 text-xs font-bold rounded-md flex items-center space-x-1.5 transition ${language === "kh" ? "bg-white text-blue-700 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
                >
                  <span className="text-sm">🇰🇭</span>
                  <span>ខ្មែរ</span>
                </button>
              </div>

              {/* Header CTA */}
              <button 
                onClick={onSwitchToPOS}
                className="hidden lg:flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black px-4 py-2.5 rounded-xl transition shadow-md shadow-indigo-600/10 active:scale-95"
              >
                <span>💻 TEST LIVE POS APP</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        ref={heroRef}
        className={`relative pt-8 sm:pt-12 md:pt-16 pb-16 overflow-hidden ${highlightClass("hero")}`}
        id="hero-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content - Column balanced to give POS more room */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-xs font-bold border border-blue-100">
              <span>{t.heroBadge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-slate-900 leading-tight">
              {language === "en" ? (
                <>Stop <span className="text-blue-600 border-b-4 border-blue-100">Cash Leakage</span> &amp; Track Profits Instantly</>
              ) : (
                <>{t.heroHeadline}</>
              )}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              {t.heroSubheadline}
            </p>

            {/* Real Copywriting Value Proposition Bullet Points */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start space-x-2.5 text-sm font-medium text-slate-700">
                <div className="p-0.5 bg-blue-100 rounded-full text-blue-700 mt-0.5">
                   <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span>{t.bulletBilingual}</span>
              </div>
              <div className="flex items-start space-x-2.5 text-sm font-medium text-slate-700">
                <div className="p-0.5 bg-blue-100 rounded-full text-blue-700 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span>{t.bulletOffline}</span>
              </div>
              <div className="flex items-start space-x-2.5 text-sm font-medium text-slate-700">
                <div className="p-0.5 bg-blue-100 rounded-full text-blue-700 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span>{t.bulletNoFees}</span>
              </div>
            </div>

            {/* Direct Conversion Calls to Action */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
              <button 
                onClick={() => demoFormRef.current?.scrollIntoView({ behavior: "smooth" })}
                className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-6 py-4 rounded-xl shadow-lg shadow-blue-600/20 flex items-center justify-center space-x-3 transition active:scale-95 group text-sm sm:text-base"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>

              <button 
                onClick={onSwitchToPOS}
                className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-extrabold px-6 py-4 rounded-xl flex items-center justify-center space-x-2 transition text-sm sm:text-base cursor-pointer active:scale-95 shadow-sm"
              >
                <span>💻 LAUNCH LIVE APP WORKSPACE</span>
                <Receipt className="w-4 h-4 text-indigo-650" />
              </button>
            </div>

            {/* Trust Badges Minimal layout */}
            <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-x-6 gap-y-3 items-center">
              <span className="text-xs text-slate-400 font-mono font-bold tracking-wider uppercase">LOCAL SYSTEM READY:</span>
              <div className="flex items-center space-x-1 bg-white border border-slate-100 px-2 py-1 rounded bg-gradient-to-r from-teal-50 to-emerald-50">
                <div className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping mr-1"></div>
                <span className="text-xs font-black text-rose-700 font-sans">ABA KHQR SYNCED</span>
              </div>
              <div className="flex items-center space-x-1 bg-white border border-slate-100 px-2 py-1 rounded">
                <WifiOff className="w-3 h-3 text-amber-500" />
                <span className="text-xs font-bold text-amber-700 font-sans">WORKS OFFLINE</span>
              </div>
            </div>
          </div>

          {/* Hero Right: THE INTERACTIVE SAAS SIMULATOR - Expanded to 7 columns */}
          <div className="lg:col-span-7 relative">
            <div className="absolute inset-0 bg-blue-600/5 rounded-3xl blur-3xl transform rotate-3"></div>

            {/* Mock Tablet Shell */}
            <div className="relative bg-slate-900 rounded-[28px] p-2.5 shadow-2xl border border-slate-800" id="tablet-cashier-simulator">
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-20 h-3.5 bg-slate-950 rounded-full z-10 hidden sm:block"></div>
              {renderCashierSimulator(false)}
            </div>
          </div>

        </div>

        {/* Dynamic Fullscreen Simulator Modal Overlay */}
        {isFullscreenPOS && (
          <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-8 animate-fade-in text-slate-200">
            <div className="relative bg-slate-900 rounded-[28px] p-3 shadow-2xl border border-slate-800 w-full max-w-6xl h-[85vh] sm:h-[90vh] flex flex-col justify-between" id="fullscreen-tablet-shell">
              <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-24 h-4 bg-slate-950 rounded-full z-20 hidden md:block"></div>
              {renderCashierSimulator(true)}
            </div>
          </div>
        )}
      </section>

      {/* Trust & Social Proof Banner */}
      <section 
        ref={trustRef}
        className={`bg-white py-12 border-y border-slate-100 ${highlightClass("trust")}`}
        id="trust-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold tracking-widest text-slate-400 uppercase mb-8">
            {t.trustTitle}
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-center justify-items-center">
            
            {/* Simulated Local Bank Badges configured as clean SVG representation layout */}
            <div className="flex items-center space-x-3 bg-slate-50 px-5 py-3.5 rounded-xl border border-slate-100 hover:border-slate-200 transition text-slate-600 w-full max-w-[200px]">
              <div className="w-7 h-7 bg-blue-600 text-white font-bold text-xs rounded-lg flex items-center justify-center">A</div>
              <div>
                <span className="block font-black text-xs text-slate-800">ABA Pay</span>
                <span className="block text-[9px] text-slate-400 tracking-wider">Fast Integration</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-slate-50 px-5 py-3.5 rounded-xl border border-slate-100 hover:border-slate-200 transition text-slate-600 w-full max-w-[200px]">
              <div className="w-7 h-7 bg-red-600 text-white font-bold text-[10px] rounded-lg flex items-center justify-center">KH</div>
              <div>
                <span className="block font-black text-xs text-slate-800">Bakong KHQR</span>
                <span className="block text-[9px] text-slate-400 tracking-wider">National Spec</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-slate-50 px-5 py-3.5 rounded-xl border border-slate-100 hover:border-slate-200 transition text-slate-600 w-full max-w-[200px]">
              <div className="w-7 h-7 bg-yellow-500 text-white font-bold text-xs rounded-lg flex items-center justify-center">W</div>
              <div>
                <span className="block font-black text-xs text-slate-800">Wing Pay</span>
                <span className="block text-[9px] text-slate-400 tracking-wider">Provincial Rich</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-slate-50 px-5 py-3.5 rounded-xl border border-slate-100 hover:border-slate-200 transition text-slate-600 w-full max-w-[200px]">
              <div className="w-7 h-7 bg-yellow-600 text-white font-bold text-xs rounded-lg flex items-center justify-center">AC</div>
              <div>
                <span className="block font-black text-xs text-slate-800">Acleda Pay</span>
                <span className="block text-[9px] text-slate-400 tracking-wider">Trust Utility</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Industries / Key Advantages Grid */}
      <section 
        ref={featuresRef}
        className={`py-16 sm:py-20 ${highlightClass("features")}`}
        id="features-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
              {t.industrySectionTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {t.industrySectionSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Restaurant Feature Block */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between space-y-6 hover:shadow-md transition">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center shadow-sm">
                  <Utensils className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{t.industryCafe}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {language === "en" 
                    ? "Stop verbal confusion and lost receipts. SabayPOS keeps your kitchen and your register instantly locked in sync, so floor staff never lose an order."
                    : "បញ្ឈប់ការយល់ច្រឡំដោយមាត់ និងការបាត់បង់វិក្កយបត្រ។ SabayPOS ភ្ជាប់ផ្ទះបាយ និងផ្នែកគិតលុយរបស់អ្នកឱ្យស៊ីសង្វាក់គ្នាភ្លាមៗ ការពារបុគ្គលិកលួចបន្លំ។"
                  }
                </p>
                
                {/* Visual spec breakdown */}
                <ul className="space-y-2.5 pt-2">
                  <li className="flex items-center space-x-2.5 text-xs font-semibold text-slate-700">
                    <Check className="w-4 h-4 text-blue-500" />
                    <span>{language === "en" ? "Kitchen Ticket Order Printing (Khmer language format)" : "ការបោះពុម្ភសំបុត្របញ្ជាទិញទៅផ្ទះបាយ (ទម្រង់អក្សរខ្មែរ)"}</span>
                  </li>
                  <li className="flex items-center space-x-2.5 text-xs font-semibold text-slate-700">
                    <Check className="w-4 h-4 text-blue-500" />
                    <span>{language === "en" ? "Visual Table Layout and Guest Bill Splitting" : "ការរៀបចំតុតាមប្លង់ហាង និងមុខងារបំបែកវិក្កយបត្រ"}</span>
                  </li>
                  <li className="flex items-center space-x-2.5 text-xs font-semibold text-slate-700">
                    <Check className="w-4 h-4 text-blue-500" />
                    <span>{language === "en" ? "Raw Food Ingredient Stock Control (Alerts on low beans/milk)" : "ការតាមដានគ្រឿងផ្សំឆៅ (ជូនដំណឹងពេលអស់ គ្រាប់កាហ្វេ/ទឹកដោះគោ)"}</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-blue-600">ROI IMPACT: -20% FOOD WASTE</span>
                <button 
                  onClick={() => demoFormRef.current?.scrollIntoView({ behavior: "smooth" })}
                  className="text-slate-600 hover:text-blue-600 text-xs font-bold inline-flex items-center space-x-1 transition"
                >
                  <span>{language === "en" ? "Request Cafe Demo" : "សាកសួរព័ត៌មានហាងកាហ្វេ"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Retail Feature Block */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between space-y-6 hover:shadow-md transition">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-700 rounded-xl flex items-center justify-center shadow-sm">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{t.industryRetail}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {language === "en" 
                    ? "Eliminate stock count headaches. Scan barcodes in milliseconds, track multi-variant wholesale items, and manage suppliers with auto-reorder sheets."
                    : "លុបបំបាត់ការឈឺក្បាលលើការរាប់ចំនួនស្តុកទំនិញ។ ស្កែនបាកូដលឿនរហ័ស តាមដានទំនិញច្រើនជម្រើស (ទំហំ ពណ៌ ម៉ាក) និងគ្រប់គ្រងការផ្គត់ផ្គង់។"
                  }
                </p>
                
                {/* Visual spec breakdown */}
                <ul className="space-y-2.5 pt-2">
                  <li className="flex items-center space-x-2.5 text-xs font-semibold text-indigo-900/85">
                    <Check className="w-4 h-4 text-indigo-500" />
                    <span>{language === "en" ? "USB / Bluetooth Barcode Scanner Integration" : "តភ្ជាប់ឧបករណ៍ស្កែនកូដតាម USB ឬ Bluetooth"}</span>
                  </li>
                  <li className="flex items-center space-x-2.5 text-xs font-semibold text-indigo-900/85">
                    <Check className="w-4 h-4 text-indigo-500" />
                    <span>{language === "en" ? "Low Stock Alerts on Mobile (Automatic notification)" : "ការជូនដំណឹងពេលទំនិញជិតអស់ពីស្តុក ទៅលើទូរស័ព្ទដៃ"}</span>
                  </li>
                  <li className="flex items-center space-x-2.5 text-xs font-semibold text-indigo-900/85">
                    <Check className="w-4 h-4 text-indigo-500" />
                    <span>{language === "en" ? "Multi-branch Inventory Syncing (Phnom Penh & Provinces)" : "ការធ្វើសមកាលកម្មស្តុកច្រើនសាខា (ភ្នំពេញ និងបណ្តាខេត្ត)"}</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-indigo-600">ROI IMPACT: ZERO STOCK LEAKAGE</span>
                <button 
                  onClick={() => demoFormRef.current?.scrollIntoView({ behavior: "smooth" })}
                  className="text-slate-600 hover:text-indigo-600 text-xs font-bold inline-flex items-center space-x-1 transition"
                >
                  <span>{language === "en" ? "Request Retail Demo" : "សាកសួរព័ត៌មានផ្នែកម៉ាត"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive ROI Calculator Section (Massive Conversion Value) */}
      <section 
        ref={calculatorRef}
        className={`py-16 sm:py-20 bg-slate-900 text-white ${highlightClass("calculator")}`}
        id="calculator-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <div className="inline-flex items-center space-x-1 bg-amber-500/10 text-amber-400 px-3 py-1 rounded-full text-xs font-bold border border-amber-500/20">
              <TrendingUp className="w-3.5 h-3.5 mr-1" />
              <span>Conversion-focused Value Assurer</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{t.calcTitle}</h2>
            <p className="text-slate-400 text-sm leading-relaxed">{t.calcSub}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Input Sliders */}
            <div className="lg:col-span-7 bg-slate-850 p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-8">
              
              {/* Slider 1: Monthly Revenue */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-xs sm:text-sm text-slate-300 font-bold max-w-xs">{t.calcRevenueLabel}</label>
                  <span className="text-lg font-black text-blue-400 font-mono">${monthlyRevenue.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="500" 
                  max="25000" 
                  step="500"
                  value={monthlyRevenue} 
                  onChange={(e) => setMonthlyRevenue(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>$500</span>
                  <span>$10,000</span>
                  <span>$25,000+</span>
                </div>
              </div>

              {/* Slider 2: Manual hours */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-xs sm:text-sm text-slate-300 font-bold max-w-xs">{t.calcHoursLabel}</label>
                  <span className="text-lg font-black text-blue-400 font-mono">{weeklyHours} Hours</span>
                </div>
                <input 
                  type="range" 
                  min="2" 
                  max="35" 
                  value={weeklyHours} 
                  onChange={(e) => setWeeklyHours(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>2 hours</span>
                  <span>15 hours</span>
                  <span>35 hours</span>
                </div>
              </div>

              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-2 leading-relaxed">
                <p>
                  🛡️ <strong>SME Insight:</strong> {language === "en" 
                    ? "In Cambodia, paper-ledger receipts result in an average of 3.5% cash leakage due to unrecorded transactions, manual slip calculations, and inventory pilferage. Over 80% of manual bookkeeping hours are completely redundant once digitized."
                    : "នៅកម្ពុជា ការធ្វើបញ្ជីដោយដៃបណ្តាលឱ្យបាត់បង់សាច់ប្រាក់ជាមធ្យម ៣.៥% ដោយសារការលក់មិនបានកត់ត្រា គិតលុយច្រឡំ និងការបាត់ឥវ៉ាន់ពីស្តុក។ ការគ្រប់គ្រងតាម SabayPOS កាត់បន្ថយការងាររហូតដល់ ៨០%។"
                  }
                </p>
              </div>

            </div>

            {/* Calculations Outputs */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-850 to-slate-900 p-6 sm:p-8 rounded-2xl border border-blue-500/30 flex flex-col justify-between h-full space-y-8">
              
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] text-slate-400 block tracking-wider uppercase font-mono">{t.calcMetricSavings}</span>
                  <span className="text-xl sm:text-2xl font-bold font-mono text-blue-400">+ ${Math.round(monthlyRevenue * 0.035).toLocaleString()} <span className="text-xs text-slate-400 font-sans">/ month</span></span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 block tracking-wider uppercase font-mono">{t.calcMetricTime}</span>
                  <span className="text-xl sm:text-2xl font-bold font-mono text-blue-400">{Math.round(weeklyHours * 0.8)} Hours Saved</span>
                </div>

                <div className="pt-4 border-t border-slate-800">
                  <span className="text-[11px] text-amber-400 font-bold block tracking-wider uppercase font-mono">{t.calcMetricYear}</span>
                  <span className="text-3xl sm:text-4xl font-black font-mono text-amber-400">
                    + ${(Math.round(monthlyRevenue * 0.035) * 12 + Math.round(weeklyHours * 0.8) * 52 * 5).toLocaleString()}
                  </span>
                  <span className="block text-[10px] text-slate-400 mt-1 italic">
                    {language === "en" ? "*Calculated based on recovered leakage and bookkeeper hourly asset value rate of $5/hr" : "*គណនាផ្អែកលើការទប់ស្កាត់ការបាត់បង់ និងការកាត់បន្ថយពេលវេលាធ្វើការ"}
                  </span>
                </div>
              </div>

              <button
                onClick={() => demoFormRef.current?.scrollIntoView({ behavior: "smooth" })}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 rounded-xl text-center flex items-center justify-center space-x-2 shadow-lg shadow-blue-950 transition active:scale-95 text-sm"
              >
                <span>{language === "en" ? "Secure My Free Demo Trial" : "ទទួលការសន្សំសំចៃរបស់ខ្ញុំភ្លាមៗ"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>
        </div>
      </section>

      {/* Customer Reviews/Success stories */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {language === "en" ? "Listen to Your Fellow Shop Owners" : "ស្តាប់សម្តីម្ចាស់អាជីវកម្មដូចរូបលោកអ្នក"}
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm">
              {language === "en" ? "Real-time modernizer success stories across Phnom Penh and major provinces" : "រឿងរ៉ាវជោគជ័យជាក់ស្តែងនៃម្ចាស់អាជីវកម្មនៅភ្នំពេញ និងតាមបណ្តាខេត្តនានា"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Story 1 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between space-y-4">
              <p className="italic text-sm text-slate-600 leading-relaxed">
                "{language === "en"
                  ? "We were losing almost 7% on coffee orders because staff sometimes forgot to write receipts during busy times or gave away discounts to friends. SabayPOS has structured our cash registers completely. It is incredibly easy to print receipts in Khmer and my staff learned it under 10 minutes."
                  : "ពួកយើងធ្លាប់បាត់ចំណូលជិត ៧% លើការលក់កាហ្វេ ព្រោះពេលខ្លះបុគ្គលិកភ្លេចកត់ចូលបញ្ជី ឬភ្លេចហែកវិក្កយបត្រឱ្យម៉ូយ។ SabayPOS បានជួយរៀបចំការលក់ឱ្យមានសណ្តាប់ធ្នាប់ជាងមុន។ បោះពុម្ពអក្សរខ្មែរស្អាត បុគ្គលិកខ្ញុំចេះប្រើលឿនណាស់។"
                }"
              </p>
              <div className="flex items-center space-x-3.5 border-t border-slate-200/50 pt-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">SN</div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Sreysor Ny</h4>
                  <p className="text-xs text-slate-500">{language === "en" ? "Owner, Toul Kork Coffee Brew, Phnom Penh" : "ម្ចាស់ហាងកាហ្វេ Toul Kork Coffee Brew, ភ្នំពេញ"}</p>
                </div>
              </div>
            </div>

            {/* Story 2 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between space-y-4">
              <p className="italic text-sm text-slate-600 leading-relaxed">
                "{language === "en"
                  ? "Our grocery minimart handles over 1,500 barcodes. Tracking stock used to be a weekly nightmare that kept me at the shop until midnight. SabayPOS scan engine works instantly, warns me of low stock on Telegram, and auto-generates dual KHR/USD QR codes at the counter."
                  : "ម៉ាតលក់គ្រឿងទេសរបស់យើងមានទំនិញជាង ១,៥០០មុខ។ កាលពីមុន ការរាប់ស្តុកគឺជាការឈឺក្បាលបំផុត។ SabayPOS ជួយស្កែនបាកូដលឿនរហ័ស ផ្ញើសារប្រាប់ខ្ញុំពេលទំនិញជិតអស់តាម Telegram និងបង្កើតកូដ KHQR ពីររូបិយប័ណ្ណភ្លាមៗនៅតុគិតលុយ។"
                }"
              </p>
              <div className="flex items-center space-x-3.5 border-t border-slate-200/50 pt-4">
                <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm">VK</div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Vireak Khorn</h4>
                  <p className="text-xs text-slate-500">{language === "en" ? "Owner, Khorn Retail MiniMart, Siem Reap" : "ម្ចាស់ម៉ាតលក់ទំនិញ Khorn Minimart, សៀមរាប"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (Conversion Assurances) */}
      <section 
        ref={faqRef}
        className={`py-16 sm:py-20 ${highlightClass("faq")}`}
        id="faq-section"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{t.faqTitle}</h2>
            <p className="text-slate-600 text-xs sm:text-sm">{t.faqSub}</p>
          </div>

          <div className="space-y-4">
            
            {/* FAQ 1 */}
            <FAQItem 
              question={language === "en" ? "Does SabayPOS work when internet goes down?" : "តើ SabayPOS ដំណើរការទេនៅពេលដាច់អ៊ីនធឺណិត?"}
              answer={language === "en" 
                ? "Yes! SabayPOS is built with full offline capacity. All transaction registers, receipt prints, and stock updates track locally. The second WiFi returns, the data automatically syncs with your secure cloud ledger without losing a single cent."
                : "បាទពិតជាបាន! SabayPOS ត្រូវបានបង្កើតឡើងជាមួយនឹងសមត្ថភាពប្រើប្រាស់ក្រៅប្រព័ន្ធ (offline) ពេញលេញ។ រាល់ការលក់ ការបោះពុម្ភវិក្កយបត្រ និងការកែប្រែស្តុកនឹងរក្សាទុកក្នុងឧបករណ៍។ ពេលមានអុិនធឺណិតឡើងវិញ ទិន្នន័យនឹងត្រូវសមកាលកម្មដោយស្វ័យប្រវត្តិ។"
              }
            />

            {/* FAQ 2 */}
            <FAQItem 
              question={language === "en" ? "Is there any setup fee or sales commission?" : "តើមានថ្លៃសេវាដំឡើង ឬកាត់កម្រៃជើងសារពីការលក់ដែរឬទេ?"}
              answer={language === "en" 
                ? "Absolutely not. Safey safeguards mean zero sales commission. Keep 100% of your sales revenue. You pay a simple monthly subscription. On-site tablet installation, training, and setup is completely free of charge for Phnom Penh and provincial capitals."
                : "មិនមានកាត់កម្រៃជើងសារទាល់តែសោះ។ រក្សាចំណូលលក់របស់អ្នក ១០០%។ លោកអ្នកគ្រាន់តែបង់ថ្លៃសេវាប្រចាំខែសាមញ្ញតែប៉ុណ្ណោះ។ ការដំឡើង និងការបណ្តុះបណ្តាលបុគ្គលិកដល់ទីតាំងគឺឥតគិតថ្លៃ ១០០% សម្រាប់ភ្នំពេញ និងតាមបណ្តាខេត្តក្រុង។"
              }
            />

            {/* FAQ 3 */}
            <FAQItem 
              question={language === "en" ? "Can I get payment receipts to print in Khmer language?" : "តើខ្ញុំអាចបោះពុម្ភវិក្កយបត្រជាភាសាខ្មែរបានទេ?"}
              answer={language === "en" 
                ? "Yes. All receipt templates inside SabayPOS fully support professional Khmer script formatting. You can customize logo, cafe address, friendly greeting messages, and tax information in both Khmer and English."
                : "បាទបាន! ទម្រង់វិក្កយបត្រសរុបនៅក្នុង SabayPOS គាំទ្រពុម្ពអក្សរខ្មែរយ៉ាងស្រស់ស្អាត និងច្បាស់លាស់។ លោកអ្នកអាចកែសម្រួលឡូហ្គោ អាសយដ្ឋានហាង សារស្វាគមន៍ និងព័ត៌មានពន្ធជាភាសាខ្មែរ និងអង់គ្លេស។"
              }
            />

            {/* FAQ 4 */}
            <FAQItem 
              question={language === "en" ? "Does SabayPOS support hardware we already own?" : "តើ SabayPOS គាំទ្រឧបករណ៍ដែលខ្ញុំមានស្រាប់ដែរឬទេ?"}
              answer={language === "en" 
                ? "Yes. Our software runs smoothly on standard Android tablets, iPads, older barcode scanners, and classic thermal ESC/POS network receipt printers. Our support team will inspect and wire your existing hardware for free."
                : "បាទបាន! កម្មវិធីរបស់យើងដំណើរការយ៉ាងរលូនលើថេប្លេត Android ស្ដង់ដារ iPad ឧបករណ៍ស្កែនកូដធ្លាប់មានស្រាប់ និងម៉ាស៊ីនបោះពុម្ពធម្មានៅក្នុងហាង។ ក្រុមការងារយើងនឹងជួយតភ្ជាប់ឧបករណ៍ចាស់ៗទាំងនោះជូនដោយមិនគិតថ្លៃ។"
              }
            />

          </div>
        </div>
      </section>

      {/* FINAL DEMO BOOKING FORM - THE BOTTOM CONVERSION ANCHOR */}
      <section 
        ref={demoFormRef}
        className={`py-16 bg-slate-100 ${highlightClass("demoForm")}`}
        id="demo-form-section"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl"></div>
            
            {!formSubmitted ? (
              <form onSubmit={handleBookingSubmit} className="space-y-6 relative">
                <div className="text-center sm:text-left space-y-2">
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900">{t.formTitle}</h3>
                  <p className="text-slate-500 text-xs sm:text-sm">{t.formSub}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">{t.formBusinessName}</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. TukTuk Coffee House"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition text-sm bg-slate-50 text-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">{t.formOwnerName}</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Sokha Som"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition text-sm bg-slate-50 text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">{t.formPhone}</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. 012 345 678"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition text-sm bg-slate-50 text-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">{t.formProvince}</label>
                    <select 
                      value={province} 
                      onChange={(e) => setProvince(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition text-sm bg-slate-50 text-slate-800"
                    >
                      {CAMBODIA_PROVINCES.map(prov => (
                        <option key={prov} value={prov}>{prov}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 block">{t.formType}</label>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setBusinessType("restaurant")}
                      className={`py-3 px-2 rounded-xl text-xs font-bold border text-center transition flex flex-col items-center justify-center space-y-1 ${businessType === "restaurant" ? "bg-blue-50 border-blue-500 text-blue-700" : "bg-slate-50 border-slate-200 hover:border-slate-350 text-slate-600"}`}
                    >
                      <Utensils className="w-4 h-4" />
                      <span className="text-[10px] break-words">{language === "en" ? "Restaurant" : "ភោជនីយដ្ឋាន"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBusinessType("retail")}
                      className={`py-3 px-2 rounded-xl text-xs font-bold border text-center transition flex flex-col items-center justify-center space-y-1 ${businessType === "retail" ? "bg-blue-50 border-blue-500 text-blue-700" : "bg-slate-50 border-slate-200 hover:border-slate-350 text-slate-600"}`}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span className="text-[10px] break-words">{language === "en" ? "Minimart" : "របាយ/ម៉ាត"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBusinessType("other")}
                      className={`py-3 px-2 rounded-xl text-xs font-bold border text-center transition flex flex-col items-center justify-center space-y-1 ${businessType === "other" ? "bg-blue-50 border-blue-500 text-blue-700" : "bg-slate-50 border-slate-200 hover:border-slate-350 text-slate-600"}`}
                    >
                      <Smartphone className="w-4 h-4" />
                      <span className="text-[10px] break-words">{language === "en" ? "Other Shop" : "ផ្សេងៗ"}</span>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl text-center flex items-center justify-center space-x-2 shadow-lg shadow-blue-600/10 transition active:scale-95 text-sm sm:text-base cursor-pointer"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>{t.formSubmit}</span>
                </button>

                <p className="text-[10px] text-center text-slate-400 font-mono mt-2">
                  🔒 No Credit Card required. Your data is protected by local compliance standards.
                </p>
              </form>
            ) : (
              <div className="text-center py-8 space-y-5 animate-fade-in">
                <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle className="w-10 h-10 stroke-[2.5]" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-black text-slate-900">{t.successTitle}</h4>
                  <p className="text-slate-600 text-sm max-w-md mx-auto">{t.successMsg}</p>
                </div>
                
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 max-w-sm mx-auto text-left space-y-2 text-xs text-slate-600">
                  <p className="font-bold text-slate-800">Your Registered Info:</p>
                  <p><strong>Shop:</strong> {businessName}</p>
                  <p><strong>Owner:</strong> {ownerName}</p>
                  <p><strong>Phone:</strong> {phoneNumber}</p>
                  <p><strong>Province:</strong> {province}</p>
                </div>

                <button 
                  onClick={handleResetForm}
                  className="text-blue-600 hover:text-blue-700 text-xs font-bold underline"
                >
                  Edit Registration / Submit Another Demo Request
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Landing Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200 mt-16 pt-8 text-center text-slate-400 space-y-3">
        <p className="text-xs font-bold text-slate-500">SabayPOS™ Cambodia — Built for Frontline Resiliency</p>
        <p className="text-[10px] font-mono">© 2026 SabayPOS. Registered with Ministry of Commerce, Licensing #823-S/KH, Phnom Penh. No association with real third-party brands.</p>
      </footer>

    </div>
  );
}

// Minimal FAQ item subcomponent for robust state encapsulation
interface FAQItemProps {
  question: string;
  answer: string;
}

function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm transition">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-slate-800 hover:bg-slate-50 transition text-sm sm:text-base outline-none"
      >
        <span>{question}</span>
        <span className={`text-blue-600 text-lg sm:text-xl font-bold transition-transform duration-200 transform ${isOpen ? "rotate-45" : ""}`}>
          ＋
        </span>
      </button>
      
      {isOpen && (
        <div className="px-5 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 bg-slate-50/50 animate-fade-in">
          {answer}
        </div>
      )}
    </div>
  );
}
