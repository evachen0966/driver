import React from 'react';
import { Order, OrderType, RoutePoint } from '../types';
import { ArrowRight, Clock, Briefcase, Users, Flame, MapPin, ArrowDown } from 'lucide-react';

interface OrderCardProps {
  order: Order;
  onClick: (order: Order) => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, onClick }) => {
  const isCombo = order.type === OrderType.COMBO;

  // Helper to render a single route row
  const renderRouteRow = (route: RoutePoint, index: number, isLast: boolean) => (
    <div key={index} className="flex items-center gap-3">
      <div className="w-14 text-sm font-bold text-slate-500 text-right whitespace-nowrap">{route.time}</div>
      <div className="flex-1 flex items-center gap-2 bg-white/60 px-2 py-1.5 rounded border border-slate-100/50">
         <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${index % 2 === 0 ? 'bg-blue-500' : 'bg-orange-500'}`}></div>
         <span className="text-base font-bold text-slate-800 truncate">{route.location}</span>
      </div>
    </div>
  );

  return (
    <div 
      onClick={() => onClick(order)}
      className={`
        relative w-full p-4 mb-4 rounded-xl shadow-sm border-2 cursor-pointer transition-transform active:scale-[0.98]
        ${isCombo ? 'bg-amber-50 border-amber-400' : 'bg-white border-slate-200'}
      `}
    >
      {/* Header Row */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            {isCombo && <Flame className="w-5 h-5 text-amber-600 fill-amber-600" />}
            <span className={`text-lg font-extrabold ${isCombo ? 'text-amber-800' : 'text-slate-800'}`}>
              {isCombo ? '來回組合 (省空車)' : '銀行派車 (單程)'}
            </span>
          </div>
          {order.timeLeft && (
            <span className="text-sm font-medium text-red-500 mt-1 bg-red-50 px-2 py-0.5 rounded-md w-fit">
              剩餘 {order.timeLeft}
            </span>
          )}
        </div>
        <div className="text-right shrink-0">
            <div className={`text-2xl font-black ${isCombo ? 'text-amber-700' : 'text-emerald-600'}`}>
                ${order.netPrice.toLocaleString()}
            </div>
            <div className="text-xs text-slate-500 font-bold">實收金額</div>
        </div>
      </div>

      {/* Routes Body */}
      <div className="space-y-3 mb-4">
        {isCombo ? (
          // COMBO VIEW: Split into two segments
          <div className="space-y-3">
             {/* Trip 1 */}
             <div className="bg-white/50 p-2 rounded-lg border border-amber-100">
                <div className="text-[10px] font-bold text-amber-600 mb-1 px-1">行程一</div>
                <div className="space-y-2">
                   {renderRouteRow(order.routes[0], 0, false)}
                   {renderRouteRow(order.routes[1], 1, true)}
                </div>
             </div>
             
             {/* Connector */}
             <div className="flex justify-center -my-1 relative z-10">
                <div className="bg-amber-100 text-amber-600 px-2 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 border border-amber-200">
                   <ArrowDown className="w-3 h-3" />
                   順路銜接
                </div>
             </div>

             {/* Trip 2 */}
             <div className="bg-white/50 p-2 rounded-lg border border-amber-100">
                <div className="text-[10px] font-bold text-amber-600 mb-1 px-1">行程二</div>
                <div className="space-y-2">
                   {renderRouteRow(order.routes[2], 2, false)}
                   {renderRouteRow(order.routes[3], 3, true)}
                </div>
             </div>
          </div>
        ) : (
          // STANDARD VIEW
          <div className="space-y-2">
             {order.routes.map((route, idx) => renderRouteRow(route, idx, idx === order.routes.length - 1))}
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="flex items-center gap-4 text-slate-500 border-t border-slate-200/50 pt-2">
         {order.subsidy && (
             <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2 py-1 rounded">
                含補貼 +${order.subsidy}
             </span>
         )}
         {order.bonus && (
             <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-2 py-1 rounded">
                車行加碼 +${order.bonus}
             </span>
         )}
         <div className="flex items-center gap-1 text-xs font-medium ml-auto">
            <Users className="w-3 h-3" /> {order.passengerCount}
            <span className="text-slate-300">|</span>
            <Briefcase className="w-3 h-3" /> {order.luggageCount}
         </div>
      </div>
    </div>
  );
};