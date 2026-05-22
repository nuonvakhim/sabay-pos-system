import React, { useState, useMemo } from "react";
import { 
  ShoppingBag, 
  Utensils, 
  Plus, 
  Minus, 
  Trash2, 
  Search, 
  Receipt, 
  Check, 
  QrCode, 
  Coins, 
  Database, 
  AlertTriangle, 
  Settings, 
  RefreshCcw, 
  BarChart3, 
  PlusCircle, 
  Info,
  Layers,
  MapPin,
  Clock,
  Briefcase,
  Store,
  DollarSign,
  TrendingUp,
  FileText,
  CheckCircle,
  Wifi,
  WifiOff
} from "lucide-react";

interface POSItem {
  id: string;
  name: string;
  nameKh: string;
  price: number;
  category: "cafe" | "mart";
  subcategory: string;
  stock: number;
}

interface CartItem extends POSItem {
  qty: number;
}

interface SaleRecord {
  id: string;
  ticketNumber: number;
  timestamp: string;
  items: { name: string; nameKh: string; price: number; qty: number }[];
  totalUSD: number;
  totalKHR: number;
  paymentMode: "KHQR" | "Cash";
  cashPaidUSD?: number;
  cashPaidKHR?: number;
  changeReturnedUSD?: number;
  changeReturnedKHR?: number;
}

interface FullPOSWorkspaceProps {
  language: "en" | "kh";
}

export default function FullPOSWorkspace({ language }: FullPOSWorkspaceProps) {
  // Top level POS States
  const [activeTab, setActiveTab] = useState<"terminal" | "products" | "inventory" | "sales" | "analytics" | "settings">("terminal");
  const [posMode, setPosMode] = useState<"cafe" | "mart">("cafe");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("all");

  const [onlineStatus, setOnlineStatus] = useState<boolean>(true);
  const [syncHistory, setSyncHistory] = useState<string[]>([
    "Terminal initialized. Local SQLite database online.",
    "Bilingual fonts mapped successfully.",
    "KHQR webhook linked to Bakong central system."
  ]);

  // Store Configuration Settings
  const [storeName, setStoreName] = useState("Sabay Market & Latte");
  const [storePhone, setStorePhone] = useState("012 888 999");
  const [exchangeRate, setExchangeRate] = useState<number>(4100); // 1 USD to KHR
  const [taxRate, setTaxRate] = useState<number>(0); // Store tax percent
  const [serviceCharge, setServiceCharge] = useState<number>(0); // Store service charge percent
  const [receiptDisclaimer, setReceiptDisclaimer] = useState("សូមអរគុណ! សូមអញ្ជើញមកម្តងទៀត! • Thank you!");

  // Master Product List State
  const [products, setProducts] = useState<POSItem[]>([
    // Cafe Items
    { id: "c1", name: "Iced Latte Coconut", nameKh: "ទឹកដោះគោឡាតេខ្ទិះ", price: 2.15, category: "cafe", subcategory: "Coffee", stock: 45 },
    { id: "c2", name: "Americano Signature", nameKh: "កាហ្វេខ្មៅអាមេរិកាណូ", price: 1.80, category: "cafe", subcategory: "Coffee", stock: 60 },
    { id: "c3", name: "Avocado Shake Deluxe", nameKh: "ទឹកក្រឡុកផ្លែបឺរពិសេស", price: 2.50, category: "cafe", subcategory: "Blended", stock: 8 },
    { id: "c4", name: "Cambodian Milk Coffee", nameKh: "កាហ្វេទឹកដោះគោទឹកកក", price: 1.50, category: "cafe", subcategory: "Coffee", stock: 80 },
    { id: "c5", name: "Matcha Frappe Ice", nameKh: "ម៉ាត់ឆាតែបៃតងក្រឡុក", price: 2.80, category: "cafe", subcategory: "Tea", stock: 14 },
    { id: "c6", name: "Passion Soda Cooler", nameKh: "ទឹកផាសិនសូដា", price: 1.75, category: "cafe", subcategory: "Refreshers", stock: 32 },
    { id: "c7", name: "Butter Croissant", nameKh: "នំបុ័ងក្រូសង់បឺរ", price: 1.90, category: "cafe", subcategory: "Bakery", stock: 5 },

    // Mart Items
    { id: "m1", name: "Instant Noodle MAMA Spicy", nameKh: "មីម៉ាម៉ាហឹរ", price: 0.45, category: "mart", subcategory: "Sacks & Cans", stock: 150 },
    { id: "m2", name: "Angkor Beer Can", nameKh: "ស្រាបៀរអង្គរ", price: 0.90, category: "mart", subcategory: "Beverages", stock: 240 },
    { id: "m3", name: "Sabay Drinking Water XL", nameKh: "ទឹកបរិសុទ្ធសប្បាយធំ", price: 0.30, category: "mart", subcategory: "Beverages", stock: 410 },
    { id: "m4", name: "Oishi Shrimp Chips", nameKh: "នំបង្គាអូអ៊ីស៊ី", price: 0.65, category: "mart", subcategory: "Snacks", stock: 9 },
    { id: "m5", name: "Cambodia Beer Red Can", nameKh: "ស្រាបៀរកម្ពុជា", price: 0.85, category: "mart", subcategory: "Beverages", stock: 180 },
    { id: "m6", name: "Coca Cola Regular Can", nameKh: "កូកាកូឡាធម្មតា", price: 0.60, category: "mart", subcategory: "Beverages", stock: 110 },
    { id: "m7", name: "Colgate Toothpaste", nameKh: "ថ្នាំដុសធ្មេញកុលហ្គេត", price: 1.45, category: "mart", subcategory: "Household", stock: 48 },
    { id: "m8", name: "Cambodian Jasmine Rice (1kg)", nameKh: "អង្ករផ្កាម្លិះ (១គីឡូ)", price: 1.20, category: "mart", subcategory: "Sacks & Cans", stock: 35 }
  ]);

  // Product Creator Form States
  const [createName, setCreateName] = useState("");
  const [createNameKh, setCreateNameKh] = useState("");
  const [createPrice, setCreatePrice] = useState("");
  const [createCategory, setCreateCategory] = useState<"cafe" | "mart">("cafe");
  const [createSubcategory, setCreateSubcategory] = useState("Unassigned");
  const [createStock, setCreateStock] = useState("50");
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);

  // Active Transaction Cart States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [receiptCounter, setReceiptCounter] = useState(1048);
  const [paymentStep, setPaymentStep] = useState<"idle" | "method_select" | "qr_workflow" | "cash_workflow" | "ticket" | "success">("idle");
  const [paymentType, setPaymentType] = useState<"KHQR" | "Cash">("KHQR");

  // Multi-currency Cash Register Calculator States
  const [cashRegisterUSD, setCashRegisterUSD] = useState("");
  const [cashRegisterKHR, setCashRegisterKHR] = useState("");

  // Completed Transactions Journal
  const [salesLedger, setSalesLedger] = useState<SaleRecord[]>([
    {
      id: "tx-501",
      ticketNumber: 1045,
      timestamp: "Today, 08:32 AM",
      items: [
        { name: "Cambodian Milk Coffee", nameKh: "កាហ្វេទឹកដោះគោទឹកកក", price: 1.50, qty: 2 },
        { name: "Butter Croissant", nameKh: "នំបុ័ងក្រូសង់បឺរ", price: 1.90, qty: 1 }
      ],
      totalUSD: 4.90,
      totalKHR: 20090,
      paymentMode: "KHQR"
    },
    {
      id: "tx-502",
      ticketNumber: 1046,
      timestamp: "Today, 09:12 AM",
      items: [
        { name: "Angkor Beer Can", nameKh: "ស្រាបៀរអង្គរ", price: 0.90, qty: 6 },
        { name: "Oishi Shrimp Chips", nameKh: "នំបង្គាអូអ៊ីស៊ី", price: 0.65, qty: 2 }
      ],
      totalUSD: 6.70,
      totalKHR: 27470,
      paymentMode: "Cash",
      cashPaidUSD: 10,
      cashPaidKHR: 0,
      changeReturnedUSD: 3,
      changeReturnedKHR: 1230 // $0.30 converted
    },
    {
      id: "tx-503",
      ticketNumber: 1047,
      timestamp: "Today, 10:04 AM",
      items: [
        { name: "Avocado Shake Deluxe", nameKh: "ទឹកក្រឡុកផ្លែបឺរពិសេស", price: 2.50, qty: 1 },
        { name: "Instant Noodle MAMA Spicy", nameKh: "មីម៉ាម៉ាហឹរ", price: 0.45, qty: 4 }
      ],
      totalUSD: 4.30,
      totalKHR: 17630,
      paymentMode: "KHQR"
    }
  ]);

  // Toggle Offline status
  const toggleNetwork = () => {
    const nextState = !onlineStatus;
    setOnlineStatus(nextState);
    const logMsg = nextState 
      ? `💻 Network restored. Pushed local transactions to Cloud Server.` 
      : `⚠️ Offline mode activated. System caching sales directly to indexedDB.`;
    setSyncHistory(prev => [logMsg, ...prev]);
  };

  // Subcategory filters list
  const subcategories = useMemo(() => {
    const list = new Set<string>();
    products
      .filter(p => p.category === posMode)
      .forEach(p => list.add(p.subcategory));
    return ["all", ...Array.from(list)];
  }, [products, posMode]);

  // Filter products for the catalog display
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      if (p.category !== posMode) return false;
      if (selectedSubcategory !== "all" && p.subcategory !== selectedSubcategory) return false;
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        return p.name.toLowerCase().includes(query) || p.nameKh.toLowerCase().includes(query);
      }
      return true;
    });
  }, [products, posMode, selectedSubcategory, searchQuery]);

  // Cart operations
  const cartTotals = useMemo(() => {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const taxValue = subtotal * (taxRate / 100);
    const serviceValue = subtotal * (serviceCharge / 100);
    const totalUSD = subtotal + taxValue + serviceValue;
    const totalKHR = Math.round(totalUSD * exchangeRate);
    return { subtotal, taxValue, serviceValue, totalUSD, totalKHR };
  }, [cart, taxRate, serviceCharge, exchangeRate]);

  const handleAddToCart = (item: POSItem) => {
    if (item.stock <= 0) {
      alert(language === "en" ? "Error: Item is out of stock!" : "បញ្ហា៖ ទំនិញដាច់ស្តុកហើយ!");
      return;
    }
    setCart(prev => {
      const idx = prev.findIndex(ci => ci.id === item.id);
      if (idx > -1) {
        if (prev[idx].qty >= item.stock) {
          alert(language === "en" ? "Cannot add more. Limit of stock reached." : "មិនអាចបន្ថែមបានទៀតទេ ដល់កម្រិតស្តុកកំណត់ហើយ។");
          return prev;
        }
        const cloned = [...prev];
        cloned[idx] = { ...cloned[idx], qty: cloned[idx].qty + 1 };
        return cloned;
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateCartQty = (id: string, increase: boolean) => {
    setCart(prev => {
      const idx = prev.findIndex(item => item.id === id);
      if (idx === -1) return prev;
      const cloned = [...prev];
      if (increase) {
        if (cloned[idx].qty >= cloned[idx].stock) {
          alert(language === "en" ? "Limited stock available" : "ស្តុកទំនិញមានកំណត់");
          return prev;
        }
        cloned[idx].qty += 1;
      } else {
        if (cloned[idx].qty <= 1) {
          // Remove from cart
          return cloned.filter(item => item.id !== id);
        }
        cloned[idx].qty -= 1;
      }
      return cloned;
    });
  };

  const handleRemoveItem = (id: string) => {
    setCart(prev => prev.filter(p => p.id !== id));
  };

  // Payment Calculation Details
  const cashChangeDetails = useMemo(() => {
    const valuePaidUSD = parseFloat(cashRegisterUSD) || 0;
    const valuePaidKHR = parseFloat(cashRegisterKHR) || 0;
    const totalPaidInUSD = valuePaidUSD + (valuePaidKHR / exchangeRate);
    const targetUSD = cartTotals.totalUSD;
    const differenceUSD = totalPaidInUSD - targetUSD;

    if (differenceUSD < 0) {
      return { changeUSD: 0, changeKHR: 0, deficitUSD: Math.abs(differenceUSD), exact: false };
    }

    const changeUSD = Math.floor(differenceUSD);
    const remainderUSD = differenceUSD - changeUSD;
    const changeKHR = Math.round(remainderUSD * exchangeRate);

    return { changeUSD, changeKHR, deficitUSD: 0, exact: differenceUSD === 0 };
  }, [cashRegisterUSD, cashRegisterKHR, cartTotals.totalUSD, exchangeRate]);

  // Checkout operations
  const handleStartCheckout = () => {
    if (cart.length === 0) return;
    setPaymentStep("method_select");
  };

  const handleSelectPaymentMethod = (mode: "KHQR" | "Cash") => {
    setPaymentType(mode);
    if (mode === "KHQR") {
      setPaymentStep("qr_workflow");
    } else {
      setCashRegisterUSD("");
      setCashRegisterKHR("");
      setPaymentStep("cash_workflow");
    }
  };

  const handleConfirmPayment = () => {
    // Deduct stocks in our Master List
    setProducts(prev => {
      return prev.map(p => {
        const cartItem = cart.find(ci => ci.id === p.id);
        if (cartItem) {
          return { ...p, stock: Math.max(0, p.stock - cartItem.qty) };
        }
        return p;
      });
    });

    const newRecord: SaleRecord = {
      id: `tx-${Date.now()}`,
      ticketNumber: receiptCounter,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + " (Live)",
      items: cart.map(c => ({ name: c.name, nameKh: c.nameKh, price: c.price, qty: c.qty })),
      totalUSD: cartTotals.totalUSD,
      totalKHR: cartTotals.totalKHR,
      paymentMode: paymentType,
      ...(paymentType === "Cash" ? {
        cashPaidUSD: parseFloat(cashRegisterUSD) || 0,
        cashPaidKHR: parseFloat(cashRegisterKHR) || 0,
        changeReturnedUSD: cashChangeDetails.changeUSD,
        changeReturnedKHR: cashChangeDetails.changeKHR
      } : {})
    };

    setSalesLedger(prev => [newRecord, ...prev]);
    setSyncHistory(prev => [
      `Completed Ticket #${receiptCounter} ($${cartTotals.totalUSD.toFixed(2)}) processed via ${paymentType}.`,
      ...prev
    ]);

    setPaymentStep("ticket");
  };

  const startNextOrder = () => {
    setCart([]);
    setReceiptCounter(prev => prev + 1);
    setPaymentStep("idle");
  };

  // Product Master list management
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(createPrice);
    const stockNum = parseInt(createStock);

    if (!createName.trim()) {
      alert("Please provide an English name.");
      return;
    }
    if (isNaN(priceNum) || priceNum <= 0) {
      alert("Please enter a valid price.");
      return;
    }

    if (editingItemId) {
      // Edit existing product
      setProducts(prev => prev.map(p => {
        if (p.id === editingItemId) {
          return {
            ...p,
            name: createName,
            nameKh: createNameKh || createName,
            price: priceNum,
            category: createCategory,
            subcategory: createSubcategory,
            stock: isNaN(stockNum) ? 0 : stockNum
          };
        }
        return p;
      }));
      setSyncHistory(prev => [`Updated product details for ID ${editingItemId}.`, ...prev]);
    } else {
      // Create new product
      const newProduct: POSItem = {
        id: `${createCategory.substring(0, 1)}-product-${Date.now()}`,
        name: createName,
        nameKh: createNameKh || createName,
        price: priceNum,
        category: createCategory,
        subcategory: createSubcategory || "General",
        stock: isNaN(stockNum) ? 50 : stockNum
      };
      setProducts(prev => [newProduct, ...prev]);
      setSyncHistory(prev => [`Created and stocked new item: ${createName}.`, ...prev]);
    }

    setIsEditorOpen(false);
    setEditingItemId(null);
    setCreateName("");
    setCreateNameKh("");
    setCreatePrice("");
    setCreateSubcategory("Unassigned");
    setCreateStock("50");
  };

  const handleStartEditProduct = (item: POSItem) => {
    setEditingItemId(item.id);
    setCreateName(item.name);
    setCreateNameKh(item.nameKh);
    setCreatePrice(item.price.toString());
    setCreateCategory(item.category);
    setCreateSubcategory(item.subcategory);
    setCreateStock(item.stock.toString());
    setIsEditorOpen(true);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm(language === "en" ? "Are you sure you want to delete this product?" : "តើអ្នកពិតជាចង់លុបទំនិញនេះមែនទេ?")) {
      setProducts(prev => prev.filter(p => p.id !== id));
      setSyncHistory(prev => [`Removed product ID ${id} from database catalog.`, ...prev]);
    }
  };

  const handleQuickRestock = (id: string, qtyToAdd: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, stock: p.stock + qtyToAdd };
      }
      return p;
    }));
    setSyncHistory(prev => [`Added ${qtyToAdd} items of stock to ID ${id}.`, ...prev]);
  };

  // Analytics Helpers
  const analyticsTotals = useMemo(() => {
    const totalRevUSD = salesLedger.reduce((sum, r) => sum + r.totalUSD, 0);
    const totalRevKHR = totalRevUSD * exchangeRate;
    const totalTransactions = salesLedger.length;
    const avgBasketUSD = totalTransactions > 0 ? (totalRevUSD / totalTransactions) : 0;
    const leakagePreventedUSD = totalRevUSD * 0.082; // 8.2% estimated leakage saved on average in Cambodia retail by auto-matching
    
    return { totalRevUSD, totalRevKHR, totalTransactions, avgBasketUSD, leakagePreventedUSD };
  }, [salesLedger, exchangeRate]);

  return (
    <div className="bg-slate-950 font-sans min-h-screen text-slate-100 flex flex-col justify-between" id="completed-pos-workspace">
      
      {/* 1. TOP STATS BAR */}
      <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2.5 rounded-xl text-white shadow-lg flex items-center justify-center">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tight font-sans text-white uppercase">{storeName}</h1>
            <p className="text-[10px] text-slate-400 font-mono flex items-center space-x-1.5 uppercase leading-none">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Bilingual Active Instance • Registered Terminal</span>
            </p>
          </div>
        </div>

        {/* Live System Synchronization State */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-xs">
            <Database className="w-3.5 h-3.5 text-blue-400" />
            <span className="font-mono text-slate-400 text-[10px] font-bold uppercase">SQLite Cache:</span>
            <span className="font-mono text-blue-400 font-bold">{onlineStatus ? "On-Sync" : "Offline Cache"}</span>
          </div>

          <button 
            onClick={toggleNetwork}
            className={`px-3 py-1.5 text-[10px] font-black rounded-lg flex items-center space-x-1.5 transition active:scale-95 border ${onlineStatus ? "bg-emerald-950/40 text-emerald-400 border-emerald-900/30" : "bg-red-950/40 text-red-400 border-red-900/30"}`}
          >
            {onlineStatus ? (
              <>
                <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                <span>ONLINE LINK</span>
              </>
            ) : (
              <>
                <WifiOff className="w-3.5 h-3.5 text-red-400 animate-pulse" />
                <span>OFFLINE LOCAL</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 2. TABBED NAVIGATION */}
      <div className="bg-slate-920 border-b border-slate-800 px-4 flex overflow-x-auto gap-1 py-1">
        <button
          onClick={() => setActiveTab("terminal")}
          className={`px-4 py-3.5 text-xs font-bold rounded-lg flex items-center space-x-2 flex-shrink-0 transition ${activeTab === "terminal" ? "bg-slate-900 text-blue-400 border-b-2 border-blue-500" : "text-slate-400 hover:bg-slate-850 hover:text-white"}`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>{language === "en" ? "Cashier Terminal" : "បញ្ជរលក់ទំនិញ"}</span>
        </button>

        <button
          onClick={() => setActiveTab("products")}
          className={`px-4 py-3.5 text-xs font-bold rounded-lg flex items-center space-x-2 flex-shrink-0 transition ${activeTab === "products" ? "bg-slate-900 text-blue-400 border-b-2 border-blue-500" : "text-slate-400 hover:bg-slate-850 hover:text-white"}`}
        >
          <Layers className="w-4 h-4" />
          <span>{language === "en" ? "Product Catalog" : "គ្រប់គ្រងមុខទំនិញ"}</span>
        </button>

        <button
          onClick={() => setActiveTab("inventory")}
          className={`px-4 py-3.5 text-xs font-bold rounded-lg flex items-center space-x-2 flex-shrink-0 transition ${activeTab === "inventory" ? "bg-slate-900 text-blue-400 border-b-2 border-blue-500" : "text-slate-400 hover:bg-slate-850 hover:text-white"}`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>{language === "en" ? "Stock & Inventory" : "បញ្ជីទំនិញក្នុងស្តុក"}</span>
        </button>

        <button
          onClick={() => setActiveTab("sales")}
          className={`px-4 py-3.5 text-xs font-bold rounded-lg flex items-center space-x-2 flex-shrink-0 transition ${activeTab === "sales" ? "bg-slate-900 text-blue-400 border-b-2 border-blue-500" : "text-slate-400 hover:bg-slate-850 hover:text-white"}`}
        >
          <FileText className="w-4 h-4" />
          <span>{language === "en" ? "Sales Ledger" : "កំណត់ហេតុលក់"}</span>
        </button>

        <button
          onClick={() => setActiveTab("analytics")}
          className={`px-4 py-3.5 text-xs font-bold rounded-lg flex items-center space-x-2 flex-shrink-0 transition ${activeTab === "analytics" ? "bg-slate-900 text-blue-400 border-b-2 border-blue-500" : "text-slate-400 hover:bg-slate-850 hover:text-white"}`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>{language === "en" ? "Analytics Insights" : "របាយការណ៍លក់"}</span>
        </button>

        <button
          onClick={() => setActiveTab("settings")}
          className={`px-4 py-3.5 text-xs font-bold rounded-lg flex items-center space-x-2 flex-shrink-0 transition ${activeTab === "settings" ? "bg-slate-900 text-blue-400 border-b-2 border-blue-500" : "text-slate-400 hover:bg-slate-850 hover:text-white"}`}
        >
          <Settings className="w-4 h-4" />
          <span>{language === "en" ? "Configurations" : "ការកំណត់ហាង"}</span>
        </button>
      </div>

      {/* 3. WORKSPACE CONTAINER */}
      <div className="flex-grow p-4 md:p-6 lg:overflow-hidden max-w-7xl mx-auto w-full">
        
        {/* ======================================= TAB: CASHIER TERMINAL ======================================= */}
        {activeTab === "terminal" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch animate-fade-in">
            
            {/* LEFT CONTAINER: PRODUCT BROWSER & MENU GRID */}
            <div className="lg:col-span-7 flex flex-col justify-between spacing-y-4">
              
              {/* Filter controls Panel */}
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3">
                <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
                  
                  {/* Cafe vs Mart Catalog Filter Buttons */}
                  <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 self-start">
                    <button
                      onClick={() => { setPosMode("cafe"); setSelectedSubcategory("all"); }}
                      className={`px-3 py-1.5 text-xs font-bold rounded-md flex items-center space-x-1.5 transition ${posMode === "cafe" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`}
                    >
                      <Utensils className="w-3.5 h-3.5" />
                      <span>{language === "en" ? "Cafe Drinks" : "ភេសជ្ជៈកាហ្វេ"}</span>
                    </button>
                    <button
                      onClick={() => { setPosMode("mart"); setSelectedSubcategory("all"); }}
                      className={`px-3 py-1.5 text-xs font-bold rounded-md flex items-center space-x-1.5 transition ${posMode === "mart" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{language === "en" ? "Mart Goods" : "ទំនិញលក់រាយ"}</span>
                    </button>
                  </div>

                  {/* High Performance Search Bar */}
                  <div className="relative flex-grow">
                    <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={language === "en" ? "Search item name or ស្វែងរកទំនិញ..." : "ស្វែងរកឈ្មោះ ឬអក្សរកូដ..."}
                      className="w-full text-xs font-sans bg-slate-950 rounded-lg pl-9 pr-4 py-2.5 border border-slate-800 focus:outline-none focus:border-blue-500 text-white placeholder-slate-500"
                    />
                  </div>

                </div>

                {/* Sub-category Pill Tags scrollbar */}
                <div className="flex overflow-x-auto gap-2 pb-1 custom-scrollbar">
                  {subcategories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedSubcategory(cat)}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold border capitalize transition flex-shrink-0 cursor-pointer ${selectedSubcategory === cat ? "bg-blue-950/60 border-blue-500 text-blue-400" : "bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200"}`}
                    >
                      {cat === "all" ? (language === "en" ? "All Categories" : "បង្ហាញទាំងអស់") : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Product Catalog Grid */}
              <div className="mt-4 overflow-y-auto lg:h-[48vh] pr-1.5 custom-scrollbar min-h-60">
                {filteredProducts.length === 0 ? (
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
                    <Layers className="w-10 h-10 mx-auto text-slate-700 mb-2" />
                    <p className="text-xs font-bold">
                      {language === "en" ? "No matches found in this subcategory." : "រកមិនឃើញទំនិញដែលស្វែងរកឡើយ។"}
                    </p>
                    <button 
                      onClick={() => { setSearchQuery(""); setSelectedSubcategory("all"); }}
                      className="text-blue-500 underline text-[11px] font-bold mt-2 hover:text-blue-400 cursor-pointer block mx-auto"
                    >
                      {language === "en" ? "Reset filters" : "លុបតម្រងស្វែងរក"}
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
                    {filteredProducts.map(item => (
                      <button
                        key={item.id}
                        onClick={() => handleAddToCart(item)}
                        className={`bg-slate-900 border text-left p-3 rounded-xl transition active:scale-95 flex flex-col justify-between h-[100px] group ${item.stock <= 0 ? "border-slate-850 opacity-40 cursor-not-allowed" : "border-slate-800 hover:border-blue-500 hover:bg-slate-850"}`}
                        disabled={item.stock <= 0}
                      >
                        <div className="space-y-1">
                          <div className="flex justify-between items-start gap-1">
                            <span className="text-[11px] font-bold text-slate-100 block truncate group-hover:text-blue-300">
                              {item.name}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400 block truncate font-sans">
                            {item.nameKh}
                          </span>
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-slate-800/40">
                          <span className="text-xs text-blue-400 font-mono font-bold">${item.price.toFixed(2)}</span>
                          
                          {/* Stock Counter Pill Badge */}
                          <span className={`text-[8.5px] font-bold px-1.5 py-0.5 rounded ${item.stock < 10 ? "bg-red-950/60 text-red-400 border border-red-900/30 font-medium" : "bg-slate-950/60 text-slate-500"}`}>
                            {item.stock} {language === "en" ? "In Stock" : "ក្នុងស្តុក"}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Sync Info Rail */}
              <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-850 text-center text-[10px] text-slate-400 font-sans italic mt-4 flex items-center justify-center space-x-1">
                <span>💡 {language === "en" ? "Click items to add to ticket. Multi-currency totals adjust immediately." : "សូមចុចលើទំនិញ ដើម្បីបញ្ចូលបញ្ជីទិញ។ ប្រព័ន្ធគណនាប្រាក់ដុល្លារ និងរៀលស្វ័យប្រវត្ត។"}</span>
              </div>
            </div>

            {/* RIGHT CONTAINER: DYNAMIC CART TICKET & CHECKOUT FLOW */}
            <div className="lg:col-span-5 bg-slate-900 rounded-2xl border border-slate-800 flex flex-col justify-between overflow-hidden relative">
              
              <div className="p-4 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-black tracking-wider uppercase text-slate-350">
                    {language === "en" ? "Active Order Cart" : "ប័ណ្ណកម្មង់ទំនិញ"}
                  </h3>
                  <p className="text-[9px] font-mono text-slate-500">ID: #{receiptCounter}</p>
                </div>
                {cart.length > 0 && (
                  <button 
                    onClick={() => {
                      if (confirm(language === "en" ? "Clear all items from current order?" : "តើអ្នកចង់សំអាតកន្ត្រកទំនិញទាំងស្រុង?")) {
                        setCart([]);
                        setPaymentStep("idle");
                      }
                    }}
                    className="text-[10px] text-red-400 hover:text-red-300 font-bold flex items-center space-x-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{language === "en" ? "Clear" : "សំអាត"}</span>
                  </button>
                )}
              </div>

              {/* Items Table scroller */}
              <div className="flex-grow overflow-y-auto p-4 space-y-2 lg:max-h-[36vh] custom-scrollbar min-h-40">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-slate-600 space-y-3 py-10">
                    <Receipt className="w-12 h-12 text-slate-750 stroke-[1.2]" />
                    <div>
                      <p className="text-xs font-bold">{language === "en" ? "Order Cart is empty" : "កន្ត្រកទំនិញទំនេរឡើយ"}</p>
                      <p className="text-[10px] text-slate-600 max-w-xs mt-1">
                        {language === "en" ? "Select products from the catalog to build receipt ticket." : "ជ្រើសរើសទំនិញចំហៀងខាងឆ្វេង ដើម្បីបង្កើតបញ្ជីទូទាត់ប្រាក់។"}
                      </p>
                    </div>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center bg-slate-950/60 p-2.5 rounded-xl border border-slate-850">
                      <div className="flex-grow min-w-0 pr-2">
                        <span className="text-[11px] font-bold text-slate-100 block truncate">{item.name}</span>
                        <div className="flex items-center space-x-1.5">
                          <span className="text-[9px] text-slate-400 font-sans block truncate">{item.nameKh}</span>
                          <span className="text-slate-700 text-[10px] select-none">•</span>
                          <span className="text-[10px] text-blue-400 font-mono font-bold">${item.price.toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 flex-shrink-0">
                        {/* Minus / Decrement */}
                        <button
                          onClick={() => updateCartQty(item.id, false)}
                          className="w-5.5 h-5.5 bg-slate-850 hover:bg-slate-800 text-slate-300 rounded-lg flex items-center justify-center transition text-xs font-bold cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs font-black text-white w-5 text-center">{item.qty}</span>
                        {/* Plus / Increment */}
                        <button
                          onClick={() => updateCartQty(item.id, true)}
                          className="w-5.5 h-5.5 bg-slate-850 hover:bg-slate-800 text-slate-300 rounded-lg flex items-center justify-center transition text-xs font-bold cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        
                        <span className="text-xs font-bold font-mono text-slate-100 min-w-12 text-right">
                          ${(item.price * item.qty).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Subtotals & Calculations Frame */}
              <div className="p-4 bg-slate-950/80 border-t border-slate-800 space-y-2 flex-shrink-0">
                {taxRate > 0 && (
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Tax/VAT ({taxRate}%)</span>
                    <span className="font-mono">${cartTotals.taxValue.toFixed(2)}</span>
                  </div>
                )}
                {serviceCharge > 0 && (
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Service Charge ({serviceCharge}%)</span>
                    <span className="font-mono">${cartTotals.serviceValue.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="flex justify-between items-baseline pt-1.5 border-t border-slate-850">
                  <span className="text-xs font-extrabold text-white uppercase">{language === "en" ? "Amount Due USD" : "សរុបដុល្លារ"}</span>
                  <span className="text-base font-black font-mono text-blue-400">${cartTotals.totalUSD.toFixed(2)}</span>
                </div>

                <div className="flex justify-between items-baseline pt-0.5">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">{language === "en" ? "Amount Due KHR" : "សរុបប្រាក់រៀល"}</span>
                  <span className="text-xs font-extrabold font-mono text-amber-500">
                    {cartTotals.totalKHR.toLocaleString()} KHR
                  </span>
                </div>

                <p className="text-[8.5px] text-slate-500 font-mono text-right leading-none">
                  * Rate: 1 USD = {exchangeRate} KHR
                </p>
              </div>

              {/* Cart CTA trigger */}
              <button
                onClick={handleStartCheckout}
                disabled={cart.length === 0}
                className={`w-full py-4 text-xs font-black uppercase text-center flex items-center justify-center space-x-2 transition ${cart.length > 0 ? "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer hover:shadow-lg hover:shadow-blue-600/10 active:scale-[0.99]" : "bg-slate-800 text-slate-500 cursor-not-allowed"}`}
              >
                <QrCode className="w-4 h-4" />
                <span>{language === "en" ? "Checkout with KHQR / Cash" : "បង់ប្រាក់ឥឡូវនេះ"}</span>
              </button>

              {/* OVERLAYS FOR COHESIVE CHECKOUT MODULAR STEPPER */}

              {/* STEP A: METHOD SELECTION */}
              {paymentStep === "method_select" && (
                <div className="absolute inset-0 bg-slate-950/95 flex flex-col justify-between p-4 z-40 animate-fade-in text-left">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-2.5 border-b border-slate-800">
                      <h4 className="text-xs font-black text-slate-200">
                        {language === "en" ? "Select Payment Channel" : "ជ្រើសរើសឆានែលបង់ប្រាក់"}
                      </h4>
                      <button onClick={() => setPaymentStep("idle")} className="text-slate-500 hover:text-white text-xs font-bold">✕</button>
                    </div>

                    <p className="text-[11px] text-slate-400">
                      {language === "en" ? "How would the customer like to settle the total bill of " : "តើអតិថិជនចង់ទូទាត់ប្រាក់ដែលសរុប "}
                      <strong className="text-white">${cartTotals.totalUSD.toFixed(2)}</strong>?
                    </p>

                    <div className="grid grid-cols-2 gap-3.5">
                      {/* KHQR BAKONG CHANNEL */}
                      <button
                        onClick={() => handleSelectPaymentMethod("KHQR")}
                        className="bg-slate-900 hover:bg-slate-850 p-4 rounded-xl border border-slate-800 hover:border-blue-500 flex flex-col items-center text-center space-y-3 cursor-pointer text-slate-200"
                      >
                        <div className="bg-red-500/10 text-red-400 p-2.5 rounded-lg border border-red-500/20">
                          <QrCode className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-black block text-white">ABA Pay / KHQR</span>
                          <span className="text-[9px] text-slate-500 uppercase block tracking-wider mt-0.5">Automated bakong</span>
                        </div>
                      </button>

                      {/* CASH REGISTER CHANNEL */}
                      <button
                        onClick={() => handleSelectPaymentMethod("Cash")}
                        className="bg-slate-900 hover:bg-slate-850 p-4 rounded-xl border border-slate-800 hover:border-blue-500 flex flex-col items-center text-center space-y-3 cursor-pointer text-slate-200"
                      >
                        <div className="bg-indigo-500/10 text-indigo-400 p-2.5 rounded-lg border border-indigo-500/20">
                          <Coins className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-black block text-white">Cash Drawer</span>
                          <span className="text-[9px] text-slate-500 uppercase block tracking-wider mt-0.5">Bilingual calculator</span>
                        </div>
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => setPaymentStep("idle")}
                    className="w-full py-2.5 bg-slate-800 hover:bg-slate-755 text-slate-300 hover:text-white rounded-lg text-xs font-bold text-center"
                  >
                    {language === "en" ? "Back to Cart" : "ត្រឡប់ក្រោយ"}
                  </button>
                </div>
              )}

              {/* STEP B: DYNAMIC KHQR CODE WORKFLOW */}
              {paymentStep === "qr_workflow" && (
                <div className="absolute inset-0 bg-slate-950/95 flex flex-col justify-between p-4 z-40 animate-fade-in text-left">
                  <div className="space-y-4 flex-grow flex flex-col justify-between">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                      <span className="text-xs font-mono font-bold text-red-500 flex items-center space-x-1">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                        <span>INTERLOCKING KHQR MERCH</span>
                      </span>
                      <button onClick={() => setPaymentStep("method_select")} className="text-slate-550 hover:text-white text-xs font-bold">✕</button>
                    </div>

                    {/* QR Code Presentation Visual */}
                    <div className="flex flex-col items-center justify-center text-center py-2">
                      <div className="bg-red-600 rounded-xl p-3 w-40 flex flex-col items-center shadow-xl border border-red-500">
                        <div className="bg-white p-2.5 rounded-lg flex flex-col items-center">
                          {/* Pattern Grid Representation */}
                          <div className="grid grid-cols-6 gap-0.5 w-24 h-24 bg-slate-50 p-1.5 rounded">
                            {/* Standard generated blocks for visual design */}
                            <div className="bg-black"></div><div className="bg-black"></div><div className="bg-white"></div><div className="bg-black"></div><div className="bg-black"></div><div className="bg-black"></div>
                            <div className="bg-black"></div><div className="bg-white"></div><div className="bg-black"></div><div className="bg-white"></div><div className="bg-white"></div><div className="bg-black"></div>
                            <div className="bg-white"></div><div className="bg-black"></div><div className="bg-black"></div><div className="bg-black"></div><div className="bg-black"></div><div className="bg-white"></div>
                            <div className="bg-black"></div><div className="bg-white"></div><div className="bg-white"></div><div className="bg-black"></div><div className="bg-white font-serif"></div><div className="bg-black"></div>
                            <div className="bg-black"></div><div className="bg-black"></div><div className="bg-white"></div><div className="bg-white"></div><div className="bg-black"></div><div className="bg-white"></div>
                            <div className="bg-black"></div><div className="bg-white"></div><div className="bg-black"></div><div className="bg-black"></div><div className="bg-black"></div><div className="bg-black"></div>
                          </div>
                          
                          {/* Miniature Bakong Insignia */}
                          <div className="bg-red-600 text-white rounded-md px-2 py-0.5 text-[7px] font-black tracking-widest uppercase mt-2 font-mono leading-none">
                            KHQR
                          </div>
                        </div>
                        <span className="text-[9px] font-black tracking-wider text-white uppercase mt-2 block font-sans">
                          {storeName}
                        </span>
                      </div>

                      {/* Explicit scanned pricing metrics */}
                      <p className="text-sm font-bold text-slate-100 mt-3 font-mono">
                        ${cartTotals.totalUSD.toFixed(2)}{" "}
                        <span className="text-slate-400 font-normal">({cartTotals.totalKHR.toLocaleString()} KHR)</span>
                      </p>

                      <div className="flex items-center space-x-2 mt-2 bg-amber-950/45 px-3 py-1 rounded-full border border-amber-900/40 text-[10px] text-amber-400 font-bold block">
                        <RefreshCcw className="w-3 h-3 animate-spin text-amber-500" />
                        <span>{language === "en" ? "Waiting for ABA Bank Webhook tap..." : "កំពុងរង់ចាំការស្កែនគណនី..."}</span>
                      </div>
                    </div>

                    {/* Control for simulator trigger to match instantly */}
                    <button
                      onClick={handleConfirmPayment}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2.5 rounded-xl cursor-pointer transition active:scale-95"
                    >
                      ⚡ {language === "en" ? "Simulate Customer ABA Pay Tap" : "សាកល្បងអតិថិជនស្កែនជោគជ័យ"}
                    </button>
                  </div>
                </div>
              )}

              {/* STEP C: CASH MULTI-CURRENCY CHANGE CALCULATOR */}
              {paymentStep === "cash_workflow" && (
                <div className="absolute inset-0 bg-slate-950/95 flex flex-col justify-between p-4 z-40 animate-fade-in text-left">
                  <div className="space-y-4 overflow-y-auto custom-scrollbar flex-grow pr-0.5">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                      <span className="text-xs font-bold text-slate-200">
                        {language === "en" ? "Bilingual Cash Calculator" : "គណនាប្រាក់អាប់ចម្រុះ"}
                      </span>
                      <button onClick={() => setPaymentStep("method_select")} className="text-slate-550 hover:text-white text-xs font-bold">✕</button>
                    </div>

                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1.5 font-mono text-[11px] leading-tight text-slate-350">
                      <div className="flex justify-between font-sans">
                        <span>{language === "en" ? "Required Due:" : "តម្លៃសរុប៖"}</span>
                        <span className="font-bold text-white text-xs">${cartTotals.totalUSD.toFixed(2)} / {cartTotals.totalKHR.toLocaleString()} KHR</span>
                      </div>
                    </div>

                    {/* Inputs formulation */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[9px] text-slate-400 font-bold mb-1 uppercase tracking-wider font-mono">
                          {language === "en" ? "Cash Received (USD)" : "ប្រាក់ទទួលជាដុល្លារ ($)"}
                        </label>
                        <div className="relative">
                          <span className="absolute left-2.5 top-2 text-slate-400 text-xs">$</span>
                          <input
                            type="number"
                            step="0.01"
                            value={cashRegisterUSD}
                            onChange={(e) => setCashRegisterUSD(e.target.value)}
                            placeholder="e.g. 10"
                            className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg pl-6 pr-2 py-2 focus:border-indigo-500 focus:outline-none text-white font-mono"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] text-slate-400 font-bold mb-1 uppercase tracking-wider font-mono">
                          {language === "en" ? "Cash Received (KHR)" : "ប្រាក់ទទួលជារៀល (៛)"}
                        </label>
                        <div className="relative">
                          <span className="absolute left-2.5 top-2 text-slate-400 text-xs">៛</span>
                          <input
                            type="number"
                            step="100"
                            value={cashRegisterKHR}
                            onChange={(e) => setCashRegisterKHR(e.target.value)}
                            placeholder="e.g. 20000"
                            className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg pl-6 pr-2 py-2 focus:border-indigo-500 focus:outline-none text-white font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Predefined Cash Quick Taps */}
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Quick Dollar Bills:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {[1, 5, 10, 20, 50, 100].map(bill => (
                          <button
                            key={bill}
                            onClick={() => {
                              setCashRegisterUSD(bill.toString());
                              setCashRegisterKHR("0");
                            }}
                            className="px-2.5 py-1 text-[10px] bg-slate-900 hover:bg-slate-800 text-slate-300 font-mono font-bold rounded-md border border-slate-850 cursor-pointer transition active:scale-90"
                          >
                            +${bill}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Calculation Outcomes Results */}
                    <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-850 space-y-2">
                      <span className="text-[9px] text-indigo-400 font-mono font-bold uppercase block tracking-wider">Change Computation</span>
                      {cashChangeDetails.deficitUSD > 0 ? (
                        <div className="text-xs font-bold text-red-400 font-sans flex justify-between">
                          <span>{language === "en" ? "Insufficient Amount Received:" : "ប្រាក់ទទួលខ្វះខាត៖"}</span>
                          <span className="font-mono">-${cashChangeDetails.deficitUSD.toFixed(2)} USD</span>
                        </div>
                      ) : (
                        <div className="space-y-1 text-slate-200">
                          <div className="flex justify-between items-baseline text-xs font-bold">
                            <span>{language === "en" ? "Dollar Change Change:" : "ប្រាក់អាប់ដុល្លារ៖"}</span>
                            <span className="font-mono text-emerald-400 text-sm font-black">${cashChangeDetails.changeUSD}.00 USD</span>
                          </div>
                          <div className="flex justify-between items-baseline text-xs font-bold pt-1.5 border-t border-slate-900">
                            <span>{language === "en" ? "Remainder Change in Riel:" : "ប្រាក់អាប់រៀល بقية៖"}</span>
                            <span className="font-mono text-amber-500 text-xs font-black">{cashChangeDetails.changeKHR.toLocaleString()} KHR</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-2.5 pt-3 border-t border-slate-850">
                    <button
                      onClick={() => setPaymentStep("method_select")}
                      className="w-1/3 py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-lg text-xs font-bold text-center"
                    >
                      {language === "en" ? "Cancel" : "បោះបង់"}
                    </button>
                    <button
                      onClick={handleConfirmPayment}
                      disabled={cashChangeDetails.deficitUSD > 0 || (cashRegisterUSD === "" && cashRegisterKHR === "")}
                      className={`w-2/3 py-2 text-xs font-black rounded-lg text-center ${cashChangeDetails.deficitUSD === 0 && (cashRegisterUSD !== "" || cashRegisterKHR !== "") ? "bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer" : "bg-slate-800 text-slate-500 cursor-not-allowed"}`}
                    >
                      {language === "en" ? "Confirm & Open Drawer" : "បញ្ជាក់អំពីការទូទាត់"}
                    </button>
                  </div>
                </div>
              )}

              {/* STEP D: PRINTED BILINGUAL TICKET SLIP */}
              {paymentStep === "ticket" && (
                <div className="absolute inset-0 bg-slate-950/95 flex flex-col justify-between p-4 z-40 animate-fade-in text-center overflow-y-auto">
                  <div className="flex-grow flex flex-col items-center justify-center py-4 space-y-3">
                    <div className="w-11 h-11 bg-emerald-100/10 text-emerald-500 rounded-full flex items-center justify-center shadow-lg border border-emerald-950/40">
                      <Check className="w-5 h-5 stroke-[3]" />
                    </div>
                    <span className="text-xs font-black tracking-wider text-emerald-400 block uppercase font-mono">
                      {language === "en" ? "Invoice Paid successfully!" : "ទូទាត់ប្រាក់ជោគជ័យ!"}
                    </span>

                    {/* Bilingual receipt paper design */}
                    <div className="bg-white text-slate-900 p-4 rounded-xl max-w-[270px] w-full text-left font-mono text-[9px] leading-relaxed shadow-lg select-all border border-slate-350">
                      <p className="text-center font-bold text-xs uppercase tracking-tight">{storeName}</p>
                      <p className="text-center text-[7.5px] text-slate-500 leading-none">MOB: {storePhone}</p>
                      <p className="text-center text-[7.5px] text-slate-400 leading-none">Phnom Penh, Cambodia</p>
                      <p className="text-center text-slate-400 my-1 leading-none">-----------------------------------</p>
                      
                      <div className="flex justify-between items-center text-slate-500 text-[8px]">
                        <span>Tx Reference:</span>
                        <span>#{receiptCounter}</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-500 text-[8px]">
                        <span>Date & Time:</span>
                        <span>{new Date().toLocaleDateString()} 12:44 PM</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-500 text-[8px]">
                        <span>Cashier:</span>
                        <span>Term_#01 (Sabay)</span>
                      </div>

                      <p className="text-center text-slate-400 my-1 leading-none">-----------------------------------</p>
                      
                      {/* Cart Items listing */}
                      <table className="w-full text-left font-mono my-1 leading-tight text-[8.5px]">
                        <thead>
                          <tr className="border-b border-slate-300 pb-0.5 text-slate-500">
                            <th>Desc</th>
                            <th className="text-center">Qty</th>
                            <th className="text-right">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {cart.map((item, i) => (
                            <tr key={i} className="align-top border-b border-slate-100">
                              <td className="py-0.5 pr-0.5 max-w-[120px] truncate leading-tight">
                                <span className="block font-bold leading-tight">{item.name}</span>
                                <span className="block text-[7.5px] text-slate-500 font-sans leading-none">{item.nameKh}</span>
                              </td>
                              <td className="text-center py-0.5">{item.qty}x</td>
                              <td className="text-right py-0.5">${(item.price * item.qty).toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      {taxRate > 0 && (
                        <div className="flex justify-between text-slate-500 text-[8px]">
                          <span>VAT/Sales Tax ({taxRate}%):</span>
                          <span>${cartTotals.taxValue.toFixed(2)}</span>
                        </div>
                      )}

                      <p className="text-center text-slate-400 my-1 leading-none">-----------------------------------</p>
                      
                      <div className="flex justify-between font-black text-slate-900 text-[10px]">
                        <span>TOTAL CASH DUE:</span>
                        <span>${cartTotals.totalUSD.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-bold text-slate-500 text-[9px] pt-0.5">
                        <span>TOTAL RIEL:</span>
                        <span>{cartTotals.totalKHR.toLocaleString()} KHR</span>
                      </div>

                      <p className="text-center text-slate-400 my-1 leading-none">-----------------------------------</p>
                      
                      <div className="flex justify-between items-center text-slate-500 text-[8px]">
                        <span>Payment Method:</span>
                        <span className="font-bold text-slate-950">{paymentType}</span>
                      </div>

                      {paymentType === "Cash" && (
                        <div className="space-y-0.5 text-slate-500 text-[8px]">
                          <div className="flex justify-between text-slate-500">
                            <span>USD Paid:</span>
                            <span>${parseFloat(cashRegisterUSD) || 0}</span>
                          </div>
                          <div className="flex justify-between text-slate-500">
                            <span>KHR Paid:</span>
                            <span>៛{(parseFloat(cashRegisterKHR) || 0).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between font-bold text-slate-900 border-t border-slate-200 pt-0.5 mt-0.5">
                            <span>Returned Change:</span>
                            <span>${cashChangeDetails.changeUSD} / {cashChangeDetails.changeKHR.toLocaleString()}៛</span>
                          </div>
                        </div>
                      )}

                      {paymentType === "KHQR" && (
                        <div className="text-center text-slate-500 font-bold bg-green-50 p-1.5 rounded border border-green-200 mt-1 flex items-center justify-center space-x-1 text-[8px]">
                          <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                          <span>BAKONG BANK SYNC OK</span>
                        </div>
                      )}

                      <p className="text-center text-[7.5px] text-slate-400 mt-3">{receiptDisclaimer}</p>
                      <p className="text-center text-[6px] text-slate-350 leading-none mt-1">SABAY COMPUTERIZED POS ENGINE</p>
                    </div>
                  </div>

                  <button
                    onClick={startNextOrder}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition active:scale-[0.98] cursor-pointer"
                  >
                    {language === "en" ? "Initiate New Order" : "ចាប់ផ្តើមការលក់បន្ទាប់"}
                  </button>
                </div>
              )}

            </div>
          </div>
        )}

        {/* ======================================= TAB: PRODUCT CATALOG ======================================= */}
        {activeTab === "products" && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-base font-black tracking-tight text-white uppercase">{language === "en" ? "Bilingual Product Inventory Catalog" : "បញ្ជីរាយនាមទំនិញក្នុងប្រព័ន្ធ"}</h2>
                <p className="text-xs text-slate-400">
                  {language === "en" ? "Configure goods categorised by Cafe beverages and Minimart retail products, with custom pricing rates." : "កំណត់តម្លៃទំនិញ ឈ្មោះទំនិញជាពីរភាសា (អង់គ្លេស និងខ្មែរ) ព្រមទាំងគ្រប់គ្រងស្តុកទំនិញ។"}
                </p>
              </div>

              <button
                onClick={() => {
                  setEditingItemId(null);
                  setCreateName("");
                  setCreateNameKh("");
                  setCreatePrice("");
                  setCreateSubcategory("Snacks");
                  setCreateStock("50");
                  setIsEditorOpen(true);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl shadow-lg shadow-blue-900/10 transition active:scale-95 flex items-center space-x-1.5 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{language === "en" ? "Add New Item" : "បន្ថែមទំនិញថ្មី"}</span>
              </button>
            </div>

            {/* PRODUCT CREATION/EDITION FLOATING DRAWER */}
            {isEditorOpen && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                  <h3 className="text-sm font-black text-white uppercase flex items-center space-x-1.5">
                    <Layers className="w-4 h-4 text-blue-400" />
                    <span>{editingItemId ? (language === "en" ? "Modify Product Details" : "កែប្រែព័ត៌មានទំនិញ") : (language === "en" ? "Create New Product Profile" : "បង្កើតទំនិញថ្មី")}</span>
                  </h3>
                  <button 
                    onClick={() => { setIsEditorOpen(false); setEditingItemId(null); }}
                    className="text-slate-400 hover:text-white font-bold text-xs"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleSaveProduct} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* English naming */}
                  <div className="md:col-span-4">
                    <label className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">
                      {language === "en" ? "English Name *" : "ឈ្មោះជាភាសាអង់គ្លេស *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={createName}
                      onChange={(e) => setCreateName(e.target.value)}
                      placeholder="e.g. Mocha Frappuccino"
                      className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 focus:border-blue-500 focus:outline-none text-white font-sans"
                    />
                  </div>

                  {/* Khmer naming */}
                  <div className="md:col-span-4">
                    <label className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">
                      {language === "en" ? "Khmer Name (Optional)" : "ឈ្មោះជាភាសាខ្មែរ (មិនបង្ខំ)"}
                    </label>
                    <input
                      type="text"
                      value={createNameKh}
                      onChange={(e) => setCreateNameKh(e.target.value)}
                      placeholder="ឧទាហរណ៍៖ កាហ្វេម៉ូកាទឹកកក"
                      className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 focus:border-blue-500 focus:outline-none text-white font-sans"
                    />
                  </div>

                  {/* Pricing Rate */}
                  <div className="md:col-span-2">
                    <label className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">
                      {language === "en" ? "Price USD ($) *" : "តម្លៃលក់ដុល្លារ *"}
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-slate-400 text-xs">$</span>
                      <input
                        type="number"
                        step="0.01"
                        required
                        min="0.05"
                        value={createPrice}
                        onChange={(e) => setCreatePrice(e.target.value)}
                        placeholder="1.95"
                        className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg pl-6 pr-2 py-2 focus:border-blue-500 focus:outline-none text-white font-mono"
                      />
                    </div>
                  </div>

                  {/* Subcategory */}
                  <div className="md:col-span-2">
                    <label className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">
                      {language === "en" ? "Category Tag" : "ស្លាកវិស័យ"}
                    </label>
                    <input
                      type="text"
                      value={createSubcategory}
                      onChange={(e) => setCreateSubcategory(e.target.value)}
                      placeholder="e.g. Soda, Snacks"
                      className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 focus:border-blue-500 focus:outline-none text-white font-sans"
                    />
                  </div>

                  {/* Module sector */}
                  <div className="md:col-span-3">
                    <label className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">
                      {language === "en" ? "Workspace Module" : "បន្ទប់ការងារលក់"}
                    </label>
                    <select
                      value={createCategory}
                      onChange={(e) => setCreateCategory(e.target.value as "cafe" | "mart")}
                      className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 cursor-pointer focus:outline-none focus:border-blue-500 text-white"
                    >
                      <option value="cafe">Cafe Drinks & Fresh Food</option>
                      <option value="mart">Minimart Retail Goods</option>
                    </select>
                  </div>

                  {/* Initial stock level */}
                  <div className="md:col-span-3">
                    <label className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">
                      {language === "en" ? "Stock Quantity" : "បរិមាណស្តុកដំបូង"}
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={createStock}
                      onChange={(e) => setCreateStock(e.target.value)}
                      className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 focus:border-blue-500 focus:outline-none text-white font-mono"
                    />
                  </div>

                  {/* Form Submission buttons */}
                  <div className="md:col-span-6 flex items-end space-x-2">
                    <button
                      type="submit"
                      className="flex-grow py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition uppercase"
                    >
                      {language === "en" ? "Save Product Settings" : "រក្សាទុកទិន្នន័យ"}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setIsEditorOpen(false); setEditingItemId(null); }}
                      className="px-4 py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-350 rounded-lg text-xs font-bold"
                    >
                      {language === "en" ? "Discard" : "បោះបង់"}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Catalog list table */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                      <th className="p-4">Item ID</th>
                      <th className="p-4">Bilingual Item Label</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Price USD</th>
                      <th className="p-4">Price KHR (Est)</th>
                      <th className="p-4">Stock Registry</th>
                      <th className="p-4 text-center">Modify Operations</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-sans">
                    {products.map(item => (
                      <tr key={item.id} className="hover:bg-slate-850/40 text-slate-200">
                        <td className="p-4 font-mono font-bold text-slate-500">{item.id}</td>
                        <td className="p-4">
                          <span className="font-extrabold text-sm block tracking-tight text-white leading-tight">{item.name}</span>
                          <span className="text-[11px] text-slate-400 leading-none">{item.nameKh}</span>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase inline-flex items-center space-x-1 ${item.category === "cafe" ? "bg-amber-950/40 text-amber-400 border border-amber-900/40" : "bg-indigo-950/40 text-indigo-400 border border-indigo-900/40"}`}>
                            {item.category === "cafe" ? "☕ Cafe" : "🛒 Mart"}
                          </span>
                          <span className="text-[10px] text-slate-500 italic ml-2">{item.subcategory}</span>
                        </td>
                        <td className="p-4 font-mono font-bold text-blue-400 text-sm">${item.price.toFixed(2)}</td>
                        <td className="p-4 font-mono text-amber-500">៛{(item.price * exchangeRate).toLocaleString()}</td>
                        <td className="p-4">
                          <span className={`font-mono font-bold px-2 py-1 rounded-md text-xs ${item.stock < 10 ? "bg-red-950/60 text-red-400 border border-red-900/30" : "bg-slate-950/80 text-emerald-400"}`}>
                            {item.stock} {language === "en" ? "units left" : "គ្រឿងក្នុងស្តុក"}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <div className="inline-flex space-x-2.5">
                            <button
                              onClick={() => handleStartEditProduct(item)}
                              className="text-[11px] font-bold text-blue-400 hover:text-blue-300 hover:underline cursor-pointer"
                            >
                              {language === "en" ? "Edit" : "កែប្រែ"}
                            </button>
                            <span className="text-slate-800 select-none">|</span>
                            <button
                              onClick={() => handleDeleteProduct(item.id)}
                              className="text-[11px] font-bold text-red-400 hover:text-red-300 hover:underline cursor-pointer"
                            >
                              {language === "en" ? "Delete" : "លុបចោល"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================= TAB: STOCK & INVENTORY ======================================= */}
        {activeTab === "inventory" && (
          <div className="space-y-6 animate-fade-in text-left">
            <div>
              <h2 className="text-base font-black tracking-tight text-white uppercase">{language === "en" ? "Retail Stock & Supplier Restocking Control" : "គ្រប់គ្រងបញ្ជីឃ្លាំង និងផ្គត់ផ្គង់បន្ថែម"}</h2>
              <p className="text-xs text-slate-400">
                {language === "en" ? "Triggers real-time alerts if stock matches warning levels (< 10 units). Restock instantly on the cashier terminal." : "ប្រព័ន្ធផ្តល់ការព្រមានស្វ័យប្រវត្តិ ប្រសិនទំនិញក្នុងស្តុកមានចំនួនតិចជាង ១០គ្រឿង ដើម្បីអនុញ្ញាតអោយបំពេញបន្ថែមជាបន្ទាន់។"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* STATS A: LOW STOCK ALERTS */}
              <div className="bg-slate-900 p-4 rounded-xl border border-rose-950 text-slate-200">
                <div className="flex items-center space-x-2.5 text-rose-450 mb-2">
                  <AlertTriangle className="w-5 h-5 text-red-400 animate-pulse" />
                  <span className="text-xs font-black uppercase tracking-wider font-mono text-red-400">Critical Stock Warnings</span>
                </div>
                <h3 className="text-2xl font-black font-mono text-white">
                  {products.filter(p => p.stock < 10).length} <span className="text-slate-500 font-normal text-xs uppercase">products flagged</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                  {language === "en" ? "Requires immediate restocking to prevent menu downtime at checkout." : "ត្រូវការបំពេញបន្ថែមជាប្រញាប់ ដើម្បីជៀសវាងការខកខានក្នុងការលក់ជូនអតិថិជន។"}
                </p>
              </div>

              {/* STATS B: TOTAL OUT OF STOCK */}
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-slate-200">
                <div className="flex items-center space-x-2.5 text-red-500 mb-2">
                  <Trash2 className="w-5 h-5 text-slate-400" />
                  <span className="text-xs font-black uppercase tracking-wider font-mono text-slate-400">Out of Stock Count</span>
                </div>
                <h3 className="text-2xl font-black font-mono text-slate-100">
                  {products.filter(p => p.stock === 0).length} <span className="text-slate-500 font-normal text-xs uppercase">items depleted</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                  {language === "en" ? "These items cannot be added to cashier order cart until restocked." : "ទំនិញទាំងនេះមិនអាចបន្ថែមចូលកន្ត្រកលក់បានទេ លុះត្រាតែមានការបញ្ចូលស្តុកជាថ្មី។"}
                </p>
              </div>

              {/* STATS C: TOTAL INVENTORY VALVE */}
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-slate-200">
                <div className="flex items-center space-x-2.5 text-blue-450 mb-2">
                  <Layers className="w-5 h-5 text-blue-400" />
                  <span className="text-xs font-black uppercase tracking-wider font-mono text-blue-400">Total Catalog Items Count</span>
                </div>
                <h3 className="text-2xl font-black font-mono text-indigo-400">
                  {products.reduce((acc, p) => acc + p.stock, 0).toLocaleString()} <span className="text-slate-500 font-normal text-xs uppercase">units active</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                  {language === "en" ? "Accumulated assets value in physical register database." : "ចំនួនទំនិញសរុបគ្រប់ប្រភេទដែលមានចរាចរណ៍ក្នុងបញ្ជរទាំងមូល។"}
                </p>
              </div>

            </div>

            {/* Restock action lists */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="p-4 bg-slate-950 border-b border-slate-800">
                <p className="text-xs font-bold text-white uppercase">{language === "en" ? "Restocking Terminal Desk" : "តុតម្រង់ជួរផ្គត់ផ្គង់បន្ថែម"}</p>
              </div>

              <div className="divide-y divide-slate-800/80">
                {products.length === 0 ? (
                  <div className="p-6 text-center text-slate-500">No products configured.</div>
                ) : (
                  products.map(item => (
                    <div key={item.id} className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-slate-850/20 transition">
                      <div className="text-left space-y-1 sm:max-w-md">
                        <div className="flex items-center space-x-2">
                          <span className="font-extrabold text-sm text-slate-200">{item.name}</span>
                          <span className="text-slate-700 select-none">•</span>
                          <span className="text-[10px] text-slate-400 font-sans italic">{item.nameKh}</span>
                        </div>
                        <div className="flex items-center space-x-2.5 text-[11px]">
                          <span className="text-slate-500 font-mono">ID: {item.id}</span>
                          <span className="text-slate-755 font-mono">Category: {item.subcategory}</span>
                          <span className="text-slate-755 select-none font-mono">|</span>
                          <span className="text-slate-550 font-mono font-medium">Estimated restock value: ${(item.price * 0.6).toFixed(2)}/unit</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 self-end sm:self-auto">
                        <div className="text-right">
                          <span className={`font-mono font-bold px-2 py-1 rounded text-xs block ${item.stock < 10 ? "bg-red-950/60 text-red-400 border border-red-900/30" : "bg-slate-950/80 text-emerald-400"}`}>
                            {item.stock} {language === "en" ? "Units available" : "គ្រាប់មានក្នុងស្តុក"}
                          </span>
                        </div>

                        {/* Instant restock button controllers */}
                        <div className="bg-slate-950 p-1 rounded-lg border border-slate-850 flex space-x-1 items-center">
                          <span className="text-[9px] uppercase font-mono font-bold text-slate-500 px-1.5">{language === "en" ? "Add Stock:" : "បន្ថែម៖"}</span>
                          <button
                            onClick={() => handleQuickRestock(item.id, 10)}
                            className="bg-slate-900 hover:bg-blue-600 hover:text-white text-slate-400 font-mono font-bold text-[10px] px-2 py-1 rounded transition cursor-pointer"
                          >
                            +10
                          </button>
                          <button
                            onClick={() => handleQuickRestock(item.id, 50)}
                            className="bg-slate-900 hover:bg-blue-600 hover:text-white text-slate-400 font-mono font-bold text-[10px] px-2 py-1 rounded transition cursor-pointer"
                          >
                            +50
                          </button>
                          <button
                            onClick={() => handleQuickRestock(item.id, 100)}
                            className="bg-slate-900 hover:bg-blue-600 hover:text-white text-slate-400 font-mono font-bold text-[10px] px-2 py-1 rounded transition cursor-pointer"
                          >
                            +100
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ======================================= TAB: SALES LEDGER ======================================= */}
        {activeTab === "sales" && (
          <div className="space-y-6 animate-fade-in text-left">
            <div>
              <h2 className="text-base font-black tracking-tight text-white uppercase">{language === "en" ? "Bilingual Transactions Ledger Log" : "កំណត់ត្រាការលក់ទូទៅ"}</h2>
              <p className="text-xs text-slate-400">
                {language === "en" ? "View previous printed tickets, review payment modes, check multi-currency changes, and audit register closes." : "ពិនិត្យវិក្កយបត្រដែលបានលក់ចេញរួច របៀបទូទាត់ប្រាក់ ព្រមទាំងព័ត៌មានលម្អិតផ្សេងៗ។"}
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl text-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 font-mono font-bold text-[10px] uppercase tracking-wider">
                      <th className="p-4">Ref Ticket</th>
                      <th className="p-4">Timestamp</th>
                      <th className="p-4">Sold Products</th>
                      <th className="p-4">Payment Channel</th>
                      <th className="p-4">Amount USD</th>
                      <th className="p-4">Amount KHR</th>
                      <th className="p-4 text-center">Receipt printout status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50 text-slate-200">
                    {salesLedger.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-12 text-center text-slate-500">No transactions recorded yet in this register session.</td>
                      </tr>
                    ) : (
                      salesLedger.map(record => (
                        <tr key={record.id} className="hover:bg-slate-850/40 transition">
                          <td className="p-4 font-mono font-bold text-slate-400">#0000{record.ticketNumber}</td>
                          <td className="p-4 text-slate-400 font-mono">{record.timestamp}</td>
                          <td className="p-4">
                            <div className="space-y-1">
                              {record.items.map((it, idx) => (
                                <div key={idx} className="flex justify-between items-center text-[10px] max-w-xs text-slate-300">
                                  <span>{it.qty}x {language === "en" ? it.name : it.nameKh}</span>
                                  <span className="text-slate-500 text-[9px] font-mono">${(it.price * it.qty).toFixed(2)}</span>
                                </div>
                              ))}
                            </div>
                          </td>
                          <td className="p-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase inline-flex items-center space-x-1 border ${record.paymentMode === "KHQR" ? "bg-red-950/40 text-red-400 border-red-900/30" : "bg-indigo-950/40 text-indigo-400 border-indigo-900/30"}`}>
                              {record.paymentMode === "KHQR" ? <QrCode className="w-3 h-3 text-red-400" /> : <Coins className="w-3 h-3 text-indigo-400" />}
                              <span>{record.paymentMode}</span>
                            </span>
                          </td>
                          <td className="p-4 font-mono font-extrabold text-blue-400 text-sm">${record.totalUSD.toFixed(2)}</td>
                          <td className="p-4 font-mono font-bold text-amber-500">៛{record.totalKHR.toLocaleString()}</td>
                          <td className="p-4 text-center">
                            <button
                              onClick={() => {
                                // Mock print alert displaying exact details
                                alert(`Reprinting Ticket #0000${record.ticketNumber} total: $${record.totalUSD.toFixed(2)} with Bilingual fonts...`);
                              }}
                              className="text-[10px] bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white px-2 py-1 rounded font-bold border border-slate-850 cursor-pointer active:scale-95"
                            >
                              Reprint Slip
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================= TAB: ANALYTICS INSIGHTS ======================================= */}
        {activeTab === "analytics" && (
          <div className="space-y-6 animate-fade-in text-left">
            <div>
              <h2 className="text-base font-black tracking-tight text-white uppercase">{language === "en" ? "Bilingual Shop Analytics & Loss Mitigation" : "របាយការណ៍លក់ និងការការពារឱនភាពថវិកា"}</h2>
              <p className="text-xs text-slate-400">
                {language === "en" ? "Tracks live transaction performance metrics, ticket size distribution, and cash reconciliation savings." : "តាមដានចំណូលសរុប ចំនួនវិក្កយបត្រ អប្បបរមានរក្សាទុក និងការការពារការលេចធ្លាយថវិកាដែលសន្សំបាន។"}
              </p>
            </div>

            {/* BENTO STATS CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* REV STATS */}
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                <p className="text-[10px] text-slate-500 font-mono uppercase font-bold tracking-wider mb-1">TOTAL SALES SEGMENT</p>
                <h3 className="text-xl font-mono font-black text-white">${analyticsTotals.totalRevUSD.toFixed(2)}</h3>
                <p className="text-xs font-mono font-bold text-amber-500">៛{analyticsTotals.totalRevKHR.toLocaleString()} KHR</p>
                <div className="text-[10px] text-emerald-400 font-bold mt-2 font-sans flex items-center space-x-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>+14.2% from normal shift</span>
                </div>
              </div>

              {/* ORDERS PROCESSED */}
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                <p className="text-[10px] text-slate-500 font-mono uppercase font-bold tracking-wider mb-1">COMPLETED TICKETS</p>
                <h3 className="text-xl font-mono font-black text-white">{analyticsTotals.totalTransactions} Orders</h3>
                <p className="text-xs font-mono text-slate-400">Average basket value: ${analyticsTotals.avgBasketUSD.toFixed(2)}</p>
                <div className="text-[10px] text-slate-500 mt-2 font-sans">
                  <span>Reconciliation accuracy rate: 100%</span>
                </div>
              </div>

              {/* LEAKAGE PREVENTED */}
              <div className="bg-slate-900 p-4 rounded-xl border border-blue-900/35 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/20">
                <div className="flex items-center space-x-1">
                  <p className="text-[10px] text-blue-400 font-mono uppercase font-bold tracking-wider mb-1">CASH LEAKAGE SAVED</p>
                  <span className="bg-blue-900 text-blue-300 text-[7px] font-bold px-1 rounded uppercase tracking-wider leading-none">Automatic Match</span>
                </div>
                <h3 className="text-xl font-mono font-black text-blue-400">${analyticsTotals.leakagePreventedUSD.toFixed(2)}</h3>
                <p className="text-[10px] text-slate-400">Est. 8.2% fraud prevented.</p>
                <p className="text-[9.5px] text-slate-500 mt-1 italic leading-tight">
                  {language === "en" ? "Stopped mismatches through direct instant Bakong sync ticker." : "ការពារការលួចបន្លំ ឬបញ្ហាក្រដាសប្រាក់ក្លែងក្លាយ តាមរយៈ BAKONG Sync។"}
                </p>
              </div>

              {/* STOCK NET WORTH */}
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                <p className="text-[10px] text-slate-500 font-mono uppercase font-bold tracking-wider mb-1">ESTIMATED ASSETS VALUE</p>
                <h3 className="text-xl font-mono font-black text-white">
                  ${products.reduce((sum, p) => sum + (p.price * p.stock), 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                </h3>
                <p className="text-xs text-emerald-400 font-bold">Health check status: Excellent</p>
                <div className="text-[10px] text-slate-500 mt-2 font-sans">
                  <span>{products.length} distinct item varieties</span>
                </div>
              </div>

            </div>

            {/* PERFORMANCE CHART DRAWN NATIVELY IN GORGEOUS CUSTOM SVG */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
              <p className="text-xs font-bold text-white uppercase tracking-wider mb-3">{language === "en" ? "HOURLY TRAFFIC PERFORMANCE" : "របាយការណ៍បរិមាណលក់តាមម៉ោងនីមួយៗ"}</p>
              
              {/* Responsive SVG container */}
              <div className="w-full h-56 bg-slate-950/80 rounded-xl border border-slate-850 p-2 relative flex items-center justify-center">
                <svg viewBox="0 0 600 220" className="w-full h-full">
                  {/* Grid Lines */}
                  <line x1="40" y1="20" x2="580" y2="20" stroke="#1e293b" strokeDasharray="3 3" />
                  <line x1="40" y1="70" x2="580" y2="70" stroke="#1e293b" strokeDasharray="3 3" />
                  <line x1="40" y1="120" x2="580" y2="120" stroke="#1e293b" strokeDasharray="3 3" />
                  <line x1="40" y1="170" x2="580" y2="170" stroke="#1e293b" strokeDasharray="3 3" />
                  <line x1="40" y1="200" x2="580" y2="200" stroke="#334155" strokeWidth="1" />

                  {/* Axis values labels */}
                  <text x="15" y="25" fill="#64748b" fontSize="8" fontFamily="monospace">$800</text>
                  <text x="15" y="75" fill="#64748b" fontSize="8" fontFamily="monospace">$400</text>
                  <text x="15" y="125" fill="#64748b" fontSize="8" fontFamily="monospace">$200</text>
                  <text x="15" y="175" fill="#64748b" fontSize="8" fontFamily="monospace">$50</text>

                  {/* Area gradient under line */}
                  <defs>
                    <linearGradient id="glowingArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Polygon graph filled area */}
                  <polygon
                    points="45,200 110,130 180,82 250,154 320,45 390,111 460,78 530,121 570,200"
                    fill="url(#glowingArea)"
                  />

                  {/* The main performance visual trend stroke */}
                  <polyline
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points="45,200 110,130 180,82 250,154 320,45 390,111 460,78 530,121"
                  />

                  {/* Glowing anchor dots hover representation */}
                  <circle cx="110" cy="130" r="4.5" fill="#ffffff" stroke="#3b82f6" strokeWidth="2" />
                  <circle cx="180" cy="82" r="4.5" fill="#ffffff" stroke="#3b82f6" strokeWidth="2" />
                  <circle cx="250" cy="154" r="4.5" fill="#ffffff" stroke="#3b82f6" strokeWidth="2" />
                  <circle cx="320" cy="45" r="5" fill="#ffffff" stroke="#eab308" strokeWidth="3" /> {/* peak hour */}
                  <circle cx="390" cy="111" r="4.5" fill="#ffffff" stroke="#3b82f6" strokeWidth="2" />
                  <circle cx="460" cy="78" r="4.5" fill="#ffffff" stroke="#3b82f6" strokeWidth="2" />
                  <circle cx="530" cy="121" r="4.5" fill="#ffffff" stroke="#3b82f6" strokeWidth="2" />

                  {/* Peak Hour tooltip Callout */}
                  <text x="320" y="32" fill="#eab308" fontSize="8.5" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">RUSH HOUR PEAK ($720)</text>

                  {/* Timeline labels axis */}
                  <text x="45" y="215" fill="#64748b" fontSize="8" fontFamily="monospace" textAnchor="middle">07:00 AM</text>
                  <text x="110" y="215" fill="#64748b" fontSize="8" fontFamily="monospace" textAnchor="middle">09:00 AM</text>
                  <text x="180" y="215" fill="#64748b" fontSize="8" fontFamily="monospace" textAnchor="middle">11:00 AM</text>
                  <text x="250" y="215" fill="#64748b" fontSize="8" fontFamily="monospace" textAnchor="middle">01:00 PM</text>
                  <text x="320" y="215" fill="#62748f" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">03:00 PM</text>
                  <text x="390" y="215" fill="#64748b" fontSize="8" fontFamily="monospace" textAnchor="middle">05:00 PM</text>
                  <text x="460" y="215" fill="#64748b" fontSize="8" fontFamily="monospace" textAnchor="middle">07:00 PM</text>
                  <text x="530" y="215" fill="#64748b" fontSize="8" fontFamily="monospace" textAnchor="middle">09:00 PM</text>
                </svg>
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-500 font-sans mt-3">
                <span>⚡ Updated just now based on master transaction logs.</span>
                <span>💡 Golden node indicates 3:00PM Peak tea-time hour.</span>
              </div>
            </div>
          </div>
        )}

        {/* ======================================= TAB: CONFIGURATIONS ======================================= */}
        {activeTab === "settings" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left animate-fade-in">
            
            {/* Store & Financial configuration panel */}
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4 shadow-xl">
              <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center space-x-1.5 border-b border-slate-800 pb-2">
                <Settings className="w-4 h-4 text-blue-400" />
                <span>Store Profile &amp; Counter Rates</span>
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">
                    Store Location / Name
                  </label>
                  <input
                    type="text"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 focus:border-blue-500 focus:outline-none text-white font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">
                    Counter Telephone No
                  </label>
                  <input
                    type="text"
                    value={storePhone}
                    onChange={(e) => setStorePhone(e.target.value)}
                    className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 focus:border-blue-500 focus:outline-none text-white font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">
                      Tax VAT Rate (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={taxRate}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        setTaxRate(isNaN(val) ? 0 : val);
                      }}
                      className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 focus:border-blue-500 focus:outline-none text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">
                      Service Charge (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={serviceCharge}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        setServiceCharge(isNaN(val) ? 0 : val);
                      }}
                      className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 focus:border-blue-500 focus:outline-none text-white font-mono"
                    />
                  </div>
                </div>

                {/* USD exchange rate setting */}
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider text-amber-400">
                    SABAY CUSTOM BANK EXCHANGE RATE (1 USD = ? KHR)
                  </label>
                  <input
                    type="number"
                    step="50"
                    min="3900"
                    max="4500"
                    value={exchangeRate}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      setExchangeRate(isNaN(val) ? 4100 : val);
                    }}
                    className="w-full text-xs bg-slate-950 border border-amber-900/60 rounded-lg px-3 py-2 text-amber-500 focus:outline-none focus:border-amber-500 font-mono font-bold"
                  />
                  <span className="text-[9px] text-slate-500 mt-1 block">
                     Cambodian standard ranges from 4,000 to 4,200. Setting custom rate updates active cashier immediately.
                  </span>
                </div>
              </div>
            </div>

            {/* Receipt template configuration & Queue Log Details */}
            <div className="space-y-6">
              
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4 shadow-xl">
                <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center space-x-1.5 border-b border-slate-800 pb-2">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <span>Receipt Template Disclaimer</span>
                </h3>

                <div>
                  <label className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">
                    Footer Bilingual Disclaimer
                  </label>
                  <textarea
                    rows={2}
                    value={receiptDisclaimer}
                    onChange={(e) => setReceiptDisclaimer(e.target.value)}
                    className="w-full text-xs bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 focus:border-blue-500 focus:outline-none text-white font-sans"
                  />
                </div>
              </div>

              {/* Local Offline Logs Console output */}
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3 shadow-xl">
                <span className="text-xs font-black tracking-wider text-blue-400 uppercase font-mono block">System Storage Journal Log</span>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 h-32 overflow-y-auto font-mono text-[9px] text-slate-400 space-y-1.5 leading-normal custom-scrollbar">
                  {syncHistory.map((log, i) => (
                    <div key={i} className="flex items-start text-left space-x-1 border-b border-slate-900/60 pb-1">
                      <span className="text-[8px] text-slate-650">[TX]</span>
                      <p>{log}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>

      {/* 4. OPERATIONAL FOOTER */}
      <div className="bg-slate-900 border-t border-slate-800 px-6 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-2">
        <span className="font-mono">SabayPOS Bilingual Core Engine v1.8 • Active Terminal Session</span>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            <span>Bilingual Fonts Active</span>
          </div>
          <span className="text-slate-800">|</span>
          <span>Bakong Core Integrated</span>
        </div>
      </div>

    </div>
  );
}
