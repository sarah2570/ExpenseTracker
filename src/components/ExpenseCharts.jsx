import React, { useMemo } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';

// Consistent category colors — same palette used in ExpenseCard badges
const CATEGORY_COLORS = {
  Food:          '#10b981',
  Transport:     '#0ea5e9',
  Utilities:     '#f59e0b',
  Shopping:      '#d946ef',
  Health:        '#f43f5e',
  Entertainment: '#8b5cf6',
  Other:         '#6b7280',
};

const TOOLTIP_STYLE = {
  contentStyle: {
    backgroundColor: '#171717',
    border: '1px solid #333',
    borderRadius: '12px',
    padding: '10px 14px',
    boxShadow: '0 8px 32px rgba(0,0,0,.6)',
  },
  itemStyle: { color: '#e5e5e5', fontSize: '13px' },
  labelStyle: { color: '#fff', fontWeight: 700, marginBottom: '4px', fontSize: '13px' },
};

/* ---------- Custom Pie Label ---------- */
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, name, percent }) => {
  if (percent < 0.05) return null; // Hide tiny slices
  const RADIAN = Math.PI / 180;
  const radius = outerRadius + 22;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="#d4d4d4" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize={12} fontWeight={600}>
      {name} {(percent * 100).toFixed(0)}%
    </text>
  );
};

/* ---------- Custom Tooltip Formatters ---------- */
const pieTipFormatter = (value) => [`$${Number(value).toFixed(2)}`, 'Amount'];
const barTipFormatter = (value) => [`$${Number(value).toFixed(2)}`, 'Spent'];

export default function ExpenseCharts({ expenses }) {
  // ---- Pie data: group by category ----
  const pieData = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      map[e.category] = (map[e.category] || 0) + Number(e.amount);
    });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
      .sort((a, b) => b.value - a.value);
  }, [expenses]);

  // ---- Bar data: group by date, format nicely ----
  const barData = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      map[e.date] = (map[e.date] || 0) + Number(e.amount);
    });
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, total]) => {
        const d = new Date(date + 'T00:00:00');
        return {
          date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          total: Math.round(total * 100) / 100,
        };
      });
  }, [expenses]);

  if (expenses.length === 0) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
      {/* ---- Pie Chart Card ---- */}
      <div className="group bg-brand-card border border-neutral-800 rounded-2xl p-5 shadow-lg overflow-hidden hover:border-neutral-700 hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-1 transition-all duration-300 ease-out relative" id="chart-pie">
        {/* Subtle top accent */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-violet-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <h3 className="text-base font-bold text-brand-white mb-4 tracking-tight">Spending by Category</h3>
        <div className="w-full h-72 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius="45%"
                outerRadius="70%"
                paddingAngle={3}
                dataKey="value"
                label={renderCustomLabel}
                labelLine={false}
                stroke="none"
              >
                {pieData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={CATEGORY_COLORS[entry.name] || CATEGORY_COLORS.Other}
                    className="drop-shadow-md"
                  />
                ))}
              </Pie>
              <Tooltip formatter={pieTipFormatter} {...TOOLTIP_STYLE} />
              <Legend
                verticalAlign="bottom"
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: '12px', color: '#a3a3a3', paddingTop: '12px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ---- Bar Chart Card ---- */}
      <div className="group bg-brand-card border border-neutral-800 rounded-2xl p-5 shadow-lg overflow-hidden hover:border-neutral-700 hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-1 transition-all duration-300 ease-out relative" id="chart-bar">
        {/* Subtle top accent */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <h3 className="text-base font-bold text-brand-white mb-4 tracking-tight">Daily Spending</h3>
        <div className="w-full h-72 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fill: '#a3a3a3', fontSize: 12 }}
                axisLine={{ stroke: '#333' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#a3a3a3', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip formatter={barTipFormatter} cursor={{ fill: 'rgba(249,115,22,0.06)' }} {...TOOLTIP_STYLE} />
              <Bar dataKey="total" radius={[8, 8, 0, 0]} maxBarSize={48}>
                {barData.map((_, i) => (
                  <Cell key={i} fill={i % 2 === 0 ? '#f97316' : '#ea580c'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
