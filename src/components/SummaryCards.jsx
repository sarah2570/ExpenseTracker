import React from 'react';
import { DollarSign, Receipt, TrendingUp } from 'lucide-react';

export default function SummaryCards({ expenses }) {
  const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const count = expenses.length;

  // Compute highest-spending category
  const categoryTotals = {};
  expenses.forEach((e) => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + Number(e.amount);
  });
  let topCategory = '—';
  let topAmount = 0;
  Object.entries(categoryTotals).forEach(([cat, total]) => {
    if (total > topAmount) {
      topCategory = cat;
      topAmount = total;
    }
  });

  const cards = [
    {
      id: 'total',
      label: 'Total Spent',
      value: `$${totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: DollarSign,
      accent: 'from-brand-orange to-orange-600',
      iconBg: 'bg-brand-orange/15',
      iconColor: 'text-brand-orange',
      ringColor: 'ring-brand-orange/20',
    },
    {
      id: 'count',
      label: 'Expenses',
      value: count,
      icon: Receipt,
      accent: 'from-brand-darkblue to-blue-700',
      iconBg: 'bg-blue-500/15',
      iconColor: 'text-blue-400',
      ringColor: 'ring-blue-500/20',
    },
    {
      id: 'top',
      label: 'Top Category',
      value: topCategory,
      subValue: topAmount > 0
        ? `$${topAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        : null,
      icon: TrendingUp,
      accent: 'from-emerald-500 to-emerald-700',
      iconBg: 'bg-emerald-500/15',
      iconColor: 'text-emerald-400',
      ringColor: 'ring-emerald-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className={`relative bg-brand-card border border-neutral-800 rounded-2xl p-5 shadow-lg overflow-hidden group hover:border-neutral-700 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/40 transition-all duration-300 ease-out ring-1 ${card.ringColor} cursor-default`}
            id={`summary-card-${card.id}`}
          >
            {/* Gradient accent bar at top */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.accent} transition-all duration-300 group-hover:h-1.5`}></div>

            {/* Decorative glow */}
            <div
              className={`absolute -top-10 -right-10 w-36 h-36 rounded-full bg-gradient-to-br ${card.accent} opacity-[0.03] group-hover:opacity-[0.08] blur-2xl transition-opacity duration-500 pointer-events-none`}
            ></div>

            <div className="relative flex items-start justify-between">
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 transition-colors duration-300 group-hover:text-neutral-400">{card.label}</span>
                <span className="text-3xl font-extrabold text-brand-white tracking-tight transition-transform duration-300 inline-block group-hover:scale-[1.02] origin-left">{card.value}</span>
                {card.subValue && (
                  <span className="text-sm font-medium text-neutral-400 mt-0.5">{card.subValue}</span>
                )}
              </div>
              <div className={`${card.iconBg} p-3 rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
                <Icon className={`w-6 h-6 ${card.iconColor} transition-transform duration-300`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
