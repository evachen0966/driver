import React, { useState, useMemo } from 'react';
import { TabView, Order, OrderType, OrderStatus, TripStage, RoutePoint, HistoryOrder } from './types';
import { MOCK_ORDERS, MOCK_STATS, MOCK_HISTORY_ORDERS } from './constants';
import { NavBar } from './components/NavBar';
import { OrderCard } from './components/OrderCard';
import { HistoryCard } from './components/HistoryCard';
import { SliderButton } from './components/SliderButton';
import { 
  User, MapPin, Navigation, Phone, 
  Camera, X, ChevronLeft, CheckCircle,
  Loader2, MapPinned as MapIcon, ArrowDown,
  LogOut, Car, ShieldCheck, HelpCircle, FileText, Smartphone, ChevronRight
} from 'lucide-react';
import { analyzeReceipt } from './services/geminiService';

// --- Onboarding Component ---
const Onboarding = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleUpload = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(2);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-6 justify-center items-center">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-black text-slate-900 mb-2">歡迎加入</h1>
        <p className="text-slate-500">只需簡單兩步，開始接單賺錢</p>
      </div>

      {step === 1 ? (
        <div className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-lg border border-slate-100 text-center">
          <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Camera className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold mb-2">上傳駕照</h3>
          <p className="text-slate-400 text-sm mb-6">我們會自動辨識您的證件資訊</p>
          
          <button 
            onClick={handleUpload}
            disabled={isProcessing}
            className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            {isProcessing ? <Loader2 className="animate-spin" /> : '開啟相機拍攝'}
          </button>
        </div>
      ) : (
        <div className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-lg border border-emerald-100 text-center animate-in fade-in zoom-in duration-300">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold mb-2">審核通過</h3>
          <p className="text-slate-400 text-sm mb-6">王大明 先生 (A123456789)<br/>您的資料已確認無誤</p>
          
          <button 
            onClick={onComplete}
            className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg rounded-xl shadow-lg shadow-emerald-200 active:scale-95 transition-transform"
          >
            開始接單
          </button>
        </div>
      )}
    </div>
  );
};

// --- Helper for Settings Item ---
interface SettingItemProps {
  icon: React.ElementType;
  label: string;
  value?: string;
  toggle?: boolean;
}

const SettingItem: React.FC<SettingItemProps> = ({ icon: Icon, label, value, toggle }) => (
  <button className="w-full flex items-center justify-between p-4 active:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
     <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center">
           <Icon className="w-5 h-5 text-slate-600" />
        </div>
        <span className="font-bold text-slate-700">{label}</span>
     </div>
     <div className="flex items-center gap-2">
        {value && <span className="text-sm text-slate-400 font-medium">{value}</span>}
        {toggle ? (
           <div className="w-10 h-6 bg-emerald-500 rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
           </div>
        ) : (
           <ChevronRight className="w-5 h-5 text-slate-300" />
        )}
     </div>
  </button>
);

// --- Main App Component ---
export default function App() {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [currentTab, setCurrentTab] = useState<TabView>(TabView.ORDER_HALL);
  const [isOnline, setIsOnline] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('全部');
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [activeTrip, setActiveTrip] = useState<Order | null>(null);
  const [tripStage, setTripStage] = useState<TripStage>(TripStage.NOT_STARTED);
  
  // History Tab State
  const [historyOrders, setHistoryOrders] = useState<HistoryOrder[]>(MOCK_HISTORY_ORDERS);
  const [historyFilter, setHistoryFilter] = useState<'PENDING' | 'SETTLED'>('PENDING');

  // Modals
  const [viewOrder, setViewOrder] = useState<Order | null>(null);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [isUploadingReceipt, setIsUploadingReceipt] = useState(false);

  // --- Tab 1: Order Hall Logic ---
  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      // Base check: Order must be available
      if (o.status !== OrderStatus.AVAILABLE) return false;

      if (selectedFilter === '全部') return true;
      
      if (selectedFilter === '組合單') {
        return o.type === OrderType.COMBO;
      }

      // Location filtering based on the first route point (Departure)
      const startNode = o.routes[0];
      
      if (selectedFilter === '台北出發') {
        // Check area "台北" or location containing "台北"
        return startNode.area === '台北' || startNode.location.includes('台北');
      }
      
      if (selectedFilter === '桃園機場出發') {
        // Check area "桃機" or location containing "桃園機場"/"桃機"
        return startNode.area === '桃機' || startNode.location.includes('桃園機場') || startNode.location.includes('桃機');
      }

      // Fallback to tags if specific location logic doesn't match
      return o.tags.includes(selectedFilter);
    });
  }, [orders, selectedFilter]);

  // --- Tab 3: History Logic ---
  const filteredHistory = useMemo(() => {
     return historyOrders.filter(h => {
        if (historyFilter === 'PENDING') return !h.isSettled;
        if (historyFilter === 'SETTLED') return h.isSettled;
        return true;
     });
  }, [historyOrders, historyFilter]);

  const handleConfirmSettled = (orderId: string) => {
    setHistoryOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, isSettled: true } 
        : order
    ));
  };

  const handleAcceptOrder = (order: Order) => {
    // Move order to Active Trip logic
    const updatedOrders = orders.map(o => 
      o.id === order.id ? { ...o, status: OrderStatus.IN_PROGRESS } : o
    );
    setOrders(updatedOrders);
    setActiveTrip(order);
    setTripStage(TripStage.TO_PICKUP);
    setViewOrder(null);
    setCurrentTab(TabView.MY_TRIPS);
  };

  // --- Tab 2: Trip Logic ---
  const advanceStage = () => {
    // Simplified state machine for demo
    // Real app would need specific logic for multi-leg trips (Combo)
    if (tripStage === TripStage.TO_PICKUP) setTripStage(TripStage.ARRIVED_PICKUP);
    else if (tripStage === TripStage.ARRIVED_PICKUP) setTripStage(TripStage.TO_DROP_OFF);
    else if (tripStage === TripStage.TO_DROP_OFF) setTripStage(TripStage.COMPLETED);
    else if (tripStage === TripStage.COMPLETED) setShowReceiptModal(true);
  };

  const handleReceiptUpload = async () => {
    setIsUploadingReceipt(true);
    await analyzeReceipt("base64mock"); // Call mock Gemini service
    setIsUploadingReceipt(false);
    setShowReceiptModal(false);
    // Cleanup trip
    setActiveTrip(null);
    setTripStage(TripStage.NOT_STARTED);
    setCurrentTab(TabView.HISTORY); // Send to History
  };

  const renderRouteList = (routes: RoutePoint[]) => (
    <div className="space-y-6 relative">
      {/* Vertical Line */}
      <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-slate-200"></div>
      
      {routes.map((r, i) => (
        <div key={i} className="relative flex gap-4">
           <div className={`relative z-10 w-4 h-4 rounded-full border-2 border-white shadow-sm shrink-0 ${i % 2 === 0 ? 'bg-blue-500' : 'bg-orange-500'}`}></div>
           <div>
             <div className="text-sm font-bold text-slate-500">{r.time}</div>
             <div className="text-lg font-bold text-slate-900">{r.location}</div>
             <div className="text-xs font-medium text-slate-400 bg-slate-100 inline-block px-1.5 py-0.5 rounded mt-1">{r.area}</div>
           </div>
        </div>
      ))}
    </div>
  );

  // --- Renders ---

  if (!isOnboarded) {
    return <Onboarding onComplete={() => setIsOnboarded(true)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* --- Header (Global) --- */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200">
            <User className="w-6 h-6 text-slate-600" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-500">你好, 王大哥</span>
            <div className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
              <span className="font-bold text-sm">{isOnline ? '接單中' : '休息中'}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
             onClick={() => setIsOnline(!isOnline)}
             className={`px-4 py-2 rounded-full font-bold text-sm transition-colors ${isOnline ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}
          >
            {isOnline ? '🟢 上線' : '🔴 休息'}
          </button>
          
          <button 
            onClick={() => {
              if (window.confirm('確定要登出嗎？')) {
                setIsOnboarded(false);
              }
            }}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-red-500 transition-colors"
          >
             <LogOut className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* --- Tab Content --- */}
      <main className="p-4">
        
        {/* VIEW: ORDER HALL */}
        {currentTab === TabView.ORDER_HALL && (
          <div className="animate-in slide-in-from-right-4 duration-300">
            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4 pb-2">
              {['全部', '組合單', '台北出發', '桃園機場出發'].map(filter => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`
                    whitespace-nowrap px-4 py-2 rounded-full font-bold text-sm border
                    ${selectedFilter === filter 
                      ? 'bg-slate-900 text-white border-slate-900' 
                      : 'bg-white text-slate-600 border-slate-200'}
                  `}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* List */}
            {filteredOrders.length > 0 ? (
              filteredOrders.map(order => (
                <OrderCard key={order.id} order={order} onClick={setViewOrder} />
              ))
            ) : (
              <div className="text-center py-20 text-slate-400">
                <p>目前沒有符合的訂單</p>
              </div>
            )}
          </div>
        )}

        {/* VIEW: MY TRIPS */}
        {currentTab === TabView.MY_TRIPS && (
          <div className="animate-in slide-in-from-right-4 duration-300 space-y-6">
            
            {activeTrip ? (
               /* ACTIVE TRIP UI */
               <div className="bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden">
                  <div className="bg-blue-600 p-4 text-white">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold opacity-80">執行中訂單</span>
                      <span className="font-mono text-xl font-black">${activeTrip.netPrice}</span>
                    </div>
                    <div className="text-2xl font-bold">
                      {tripStage === TripStage.TO_PICKUP ? '前往接客' :
                       tripStage === TripStage.ARRIVED_PICKUP ? '等待乘客' :
                       tripStage === TripStage.TO_DROP_OFF ? '前往目的地' : '行程結束'}
                    </div>
                  </div>

                  <div className="p-5 space-y-6">
                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-4">
                      <button className="flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl py-4 active:scale-95 transition-transform">
                         <Navigation className="w-8 h-8 text-blue-600 mb-2" />
                         <span className="font-bold text-slate-700">開啟導航</span>
                      </button>
                      <button className="flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl py-4 active:scale-95 transition-transform">
                         <Phone className="w-8 h-8 text-emerald-600 mb-2" />
                         <span className="font-bold text-slate-700">聯絡乘客</span>
                      </button>
                    </div>

                    {/* Routes visual */}
                    <div className="relative pl-4 border-l-2 border-slate-200 space-y-6 my-4">
                       {activeTrip.routes.map((r, i) => (
                         <div key={i} className="relative">
                           <div className={`absolute -left-[21px] top-1 w-4 h-4 rounded-full border-2 border-white ${i % 2 === 0 ? 'bg-blue-500' : 'bg-orange-500'}`}></div>
                           <div className="text-xs font-bold text-slate-400 mb-0.5">{r.time}</div>
                           <div className="font-bold text-lg text-slate-800">{r.location}</div>
                         </div>
                       ))}
                    </div>

                    {/* Slider */}
                    <div className="pt-2">
                       {tripStage === TripStage.TO_PICKUP && (
                         <SliderButton label="滑動 確認到達" onConfirm={advanceStage} colorClass="bg-blue-500" />
                       )}
                       {tripStage === TripStage.ARRIVED_PICKUP && (
                         <SliderButton label="滑動 開始行程" onConfirm={advanceStage} colorClass="bg-orange-500" />
                       )}
                       {tripStage === TripStage.TO_DROP_OFF && (
                         <SliderButton label="滑動 結束行程" onConfirm={advanceStage} colorClass="bg-emerald-500" />
                       )}
                       {tripStage === TripStage.COMPLETED && (
                         <button 
                           onClick={() => setShowReceiptModal(true)}
                           className="w-full h-16 rounded-full bg-emerald-600 text-white font-bold text-xl shadow-lg animate-pulse"
                         >
                           回報單據 & 收款
                         </button>
                       )}
                    </div>
                  </div>
               </div>
            ) : (
              <div className="text-center py-20">
                 <MapIcon className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                 <h3 className="text-lg font-bold text-slate-400">目前無執行中行程</h3>
                 <button onClick={() => setCurrentTab(TabView.ORDER_HALL)} className="mt-4 text-blue-600 font-bold">前往接單大廳</button>
              </div>
            )}
          </div>
        )}

        {/* VIEW: HISTORY (Former Wallet) */}
        {currentTab === TabView.HISTORY && (
          <div className="animate-in slide-in-from-right-4 duration-300">
            {/* Daily Card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-lg mb-6">
               <div className="flex justify-between items-start mb-6">
                 <div>
                   <div className="text-slate-400 text-sm font-bold mb-1">今日淨利</div>
                   <div className="text-4xl font-black tracking-tight">${MOCK_STATS.todayNet.toLocaleString()}</div>
                 </div>
                 <div className="bg-white/10 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold">
                    {MOCK_STATS.todayTrips} 單
                 </div>
               </div>
               <div className="flex gap-4 text-sm border-t border-white/10 pt-4">
                  <div>
                     <span className="text-slate-400 mr-2">空車率</span>
                     <span className={`font-bold ${MOCK_STATS.emptyRate < 20 ? 'text-emerald-400' : 'text-orange-400'}`}>
                       {MOCK_STATS.emptyRate}%
                     </span>
                  </div>
                  <div>
                    <span className="text-slate-400 mr-2">累計金額</span>
                    <span className="font-bold">${MOCK_STATS.totalAccumulated.toLocaleString()}</span>
                  </div>
               </div>
            </div>

            {/* History Tabs */}
            <div className="flex bg-slate-200 p-1 rounded-xl mb-4">
               <button 
                 onClick={() => setHistoryFilter('PENDING')}
                 className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${historyFilter === 'PENDING' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
               >
                 待處理 ({historyOrders.filter(h => !h.isSettled).length})
               </button>
               <button 
                 onClick={() => setHistoryFilter('SETTLED')}
                 className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${historyFilter === 'SETTLED' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
               >
                 已結案
               </button>
            </div>

            {/* History List */}
            <div>
               {filteredHistory.map(history => (
                 <HistoryCard 
                    key={history.id} 
                    order={history} 
                    onConfirmSettled={handleConfirmSettled}
                 />
               ))}
               
               {filteredHistory.length === 0 && (
                 <div className="text-center py-10 text-slate-400 text-sm">
                   無{historyFilter === 'PENDING' ? '待處理' : '已結案'}訂單
                 </div>
               )}
            </div>
          </div>
        )}

         {/* VIEW: SETTINGS */}
         {currentTab === TabView.SETTINGS && (
           <div className="animate-in slide-in-from-right-4 duration-300 pb-6">
             {/* Profile Header */}
             <div className="bg-white p-6 mb-6 shadow-sm border-b border-slate-100 flex items-center gap-4">
                <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center text-slate-500">
                   <User className="w-8 h-8" />
                </div>
                <div>
                   <h2 className="text-xl font-bold text-slate-900">王大明</h2>
                   <p className="text-slate-500 text-sm">ID: TDA-8888</p>
                   <div className="flex items-center gap-1 mt-1 text-yellow-500">
                      <span>★</span><span className="text-slate-700 font-bold text-sm">4.9</span>
                   </div>
                </div>
             </div>

             {/* Menu Group 1 */}
             <div className="bg-white border-y border-slate-100 mb-6">
                <SettingItem icon={Car} label="車輛資訊設定" value="Toyota Camry" />
                <SettingItem icon={Navigation} label="導航應用程式" value="Google Maps" />
                <SettingItem icon={Smartphone} label="接單推播通知" toggle />
             </div>

             {/* Menu Group 2 */}
             <div className="bg-white border-y border-slate-100 mb-6">
                <SettingItem icon={ShieldCheck} label="隱私權與安全" />
                <SettingItem icon={HelpCircle} label="常見問題與協助" />
                <SettingItem icon={FileText} label="使用條款" />
             </div>
             
             <div className="text-center text-slate-300 text-xs">
                DriverPro v1.0.5 (202412)
             </div>
           </div>
         )}
      </main>

      {/* --- Bottom Navigation --- */}
      <NavBar currentTab={currentTab} onTabChange={setCurrentTab} />

      {/* --- MODAL: Order Details --- */}
      {viewOrder && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom-10 duration-300 max-h-[90vh] overflow-y-auto no-scrollbar">
             {/* Map Placeholder */}
             <div className="h-40 bg-slate-100 relative flex items-center justify-center shrink-0">
                <MapPin className="text-slate-300 w-12 h-12" />
                <div className="absolute top-4 left-4 z-10">
                   <button onClick={() => setViewOrder(null)} className="bg-white rounded-full p-2 shadow-md">
                     <ChevronLeft className="w-6 h-6" />
                   </button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent"></div>
             </div>
             
             <div className="p-6 -mt-4 relative z-10 bg-white">
                <div className="flex justify-between items-center mb-4">
                   <span className="bg-slate-900 text-white px-3 py-1 rounded-md text-xs font-bold">
                     {viewOrder.type === OrderType.COMBO ? '組合單' : '一般單'}
                   </span>
                   <span className="text-2xl font-black text-slate-900">${viewOrder.netPrice.toLocaleString()}</span>
                </div>

                <h2 className="text-lg font-bold text-slate-700 mb-4">行程詳情</h2>
                
                <div className="mb-6">
                  {viewOrder.type === OrderType.COMBO ? (
                    <div className="space-y-6">
                      {/* Trip 1 */}
                      <div>
                         <div className="text-xs font-bold text-slate-400 uppercase mb-2">行程一</div>
                         {renderRouteList([viewOrder.routes[0], viewOrder.routes[1]])}
                      </div>
                      
                      {/* Connection */}
                      <div className="flex items-center gap-2 text-amber-600 font-bold text-sm bg-amber-50 p-2 rounded-lg">
                         <ArrowDown className="w-4 h-4" />
                         接續行程
                      </div>

                      {/* Trip 2 */}
                      <div>
                         <div className="text-xs font-bold text-slate-400 uppercase mb-2">行程二</div>
                         {renderRouteList([viewOrder.routes[2], viewOrder.routes[3]])}
                      </div>
                    </div>
                  ) : (
                    renderRouteList(viewOrder.routes)
                  )}
                </div>

                {/* Breakdown */}
                <div className="bg-slate-50 rounded-xl p-4 mb-6 space-y-2 text-sm">
                   <div className="flex justify-between text-slate-500">
                      <span>總車資</span>
                      <span>${viewOrder.grossPrice}</span>
                   </div>
                   <div className="flex justify-between text-red-400">
                      <span>平台/車行抽成</span>
                      <span>-${viewOrder.grossPrice - viewOrder.netPrice + (viewOrder.subsidy || 0)}</span>
                   </div>
                   {viewOrder.subsidy && (
                     <div className="flex justify-between text-blue-500 font-bold">
                        <span>額外補貼</span>
                        <span>+${viewOrder.subsidy}</span>
                     </div>
                   )}
                   <div className="border-t border-slate-200 pt-2 mt-2 flex justify-between text-slate-900 font-bold text-base">
                      <span>預計入袋</span>
                      <span>${viewOrder.netPrice}</span>
                   </div>
                </div>

                <button 
                  onClick={() => handleAcceptOrder(viewOrder)}
                  className="w-full bg-blue-600 text-white font-bold text-xl h-14 rounded-xl shadow-lg shadow-blue-200 active:scale-95 transition-transform"
                >
                   確認接單
                </button>
             </div>
          </div>
        </div>
      )}

      {/* --- MODAL: Receipt Upload --- */}
      {showReceiptModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6 animate-in fade-in">
            <div className="bg-white w-full max-w-sm rounded-2xl p-6 text-center relative">
               <button onClick={() => setShowReceiptModal(false)} className="absolute top-4 right-4 text-slate-300 hover:text-slate-500"><X /></button>
               
               <h3 className="text-xl font-black text-slate-800 mb-2">行程結束回報</h3>
               <p className="text-slate-500 mb-8">請拍攝簽單或里程表以上傳</p>

               {isUploadingReceipt ? (
                 <div className="py-10 flex flex-col items-center">
                    <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
                    <span className="font-bold text-slate-600">AI 辨識中...</span>
                 </div>
               ) : (
                 <button 
                   onClick={handleReceiptUpload}
                   className="w-full aspect-square bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center gap-3 hover:bg-slate-50 active:border-blue-500 transition-colors"
                 >
                    <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center">
                       <Camera className="w-8 h-8 text-blue-500" />
                    </div>
                    <span className="font-bold text-slate-400">點擊開啟相機</span>
                 </button>
               )}
            </div>
         </div>
      )}

    </div>
  );
}