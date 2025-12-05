import React from 'react';
import { HistoryOrder } from '../types';
import { Phone, Clock, FileCheck, CheckCircle2, User, Hourglass } from 'lucide-react';

interface HistoryCardProps {
  order: HistoryOrder;
  onConfirmSettled?: (id: string) => void;
}

export const HistoryCard: React.FC<HistoryCardProps> = ({ order, onConfirmSettled }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-3 overflow-hidden">
      
      {/* 1. Header Row */}
      <div className="flex justify-between items-center p-4 pb-2">
         <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-600" />
            <span className="text-lg font-black text-slate-900">{order.time}</span>
            <span className="bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded text-xs font-bold">{order.date}</span>
         </div>
         <div className="text-xs font-bold text-slate-400">
            {order.id}
         </div>
      </div>

      {/* 2. Route Section */}
      <div className="px-4 py-2 relative">
         {/* Vertical connector line */}
         <div className="absolute left-[22px] top-4 bottom-4 w-0.5 bg-slate-200"></div>
         
         <div className="space-y-4">
             {/* Start */}
             <div className="relative pl-6">
                <div className="absolute left-0 top-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm z-10"></div>
                <div className="text-base font-bold text-slate-800">{order.startLocation}</div>
             </div>
             {/* End */}
             <div className="relative pl-6">
                 {/* Visual trick: No dot for end point in some designs, or small square. Using indented text per image inspiration */}
                 <div className="text-lg font-bold text-slate-800">{order.endLocation}</div>
             </div>
         </div>
      </div>

      {/* 3. Driver/Agency Info & Status Badge */}
      <div className="px-4 py-3 flex items-center justify-between">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
               <User className="w-5 h-5 text-slate-500" />
            </div>
            <div>
               <div className="font-bold text-slate-800 text-sm">{order.agencyName}</div>
               <div className="text-[10px] text-slate-400 font-bold">RBB-7777</div>
            </div>
            <a href={`tel:${order.agencyPhone}`} className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center active:scale-95 transition-transform">
               <Phone className="w-4 h-4 text-emerald-600 fill-emerald-600" />
            </a>
         </div>

         {/* Status Badge */}
         <div>
            {order.isSettled ? (
               <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded text-xs font-bold">
                  <CheckCircle2 className="w-3 h-3" /> 已結算
               </div>
            ) : order.agencyConfirmed ? (
               <div className="flex items-center gap-1 text-orange-600 bg-orange-50 px-2 py-1 rounded text-xs font-bold">
                  <FileCheck className="w-3 h-3" /> 待結算
               </div>
            ) : (
               <div className="flex items-center gap-1 text-blue-600 bg-blue-50 px-2 py-1 rounded text-xs font-bold">
                  <Hourglass className="w-3 h-3" /> 確認中
               </div>
            )}
         </div>
      </div>

      {/* 4. Price & Footer Action */}
      <div className="px-4 pb-4">
         <div className="flex justify-between items-end border-t border-dashed border-slate-200 pt-3 mb-3">
             <span className="text-sm font-bold text-slate-500">訂單金額</span>
             <span className="text-xl font-black text-slate-900">${order.netPrice.toLocaleString()}</span>
         </div>

         {/* Action Button Area */}
         {!order.isSettled && (
             <div className="mt-2">
               {order.agencyConfirmed ? (
                  <button 
                     onClick={(e) => {
                        e.stopPropagation();
                        onConfirmSettled?.(order.id);
                     }}
                     className="w-full h-12 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-lg flex items-center justify-center gap-2 transition-colors shadow-blue-200 shadow-md"
                  >
                     <FileCheck className="w-5 h-5" />
                     確認已結算
                  </button>
               ) : (
                  <button 
                     disabled
                     className="w-full h-12 bg-blue-50 text-blue-600 font-bold rounded-lg flex items-center justify-center gap-2 cursor-not-allowed opacity-80"
                  >
                     <Hourglass className="w-4 h-4" />
                     等待車行確認中...
                  </button>
               )}
             </div>
         )}
      </div>
    </div>
  );
};