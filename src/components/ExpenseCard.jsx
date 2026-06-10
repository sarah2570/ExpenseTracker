import React from 'react';
import { Pencil, Trash2, CalendarDays, StickyNote } from 'lucide-react';

const CATEGORY_STYLES = {
  Food:          { bg: 'bg-emerald-500/15', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  Transport:     { bg: 'bg-sky-500/15',     text: 'text-sky-400',     border: 'border-sky-500/30' },
  Utilities:     { bg: 'bg-amber-500/15',   text: 'text-amber-400',   border: 'border-amber-500/30' },
  Shopping:      { bg: 'bg-fuchsia-500/15',  text: 'text-fuchsia-400', border: 'border-fuchsia-500/30' },
  Health:        { bg: 'bg-rose-500/15',     text: 'text-rose-400',    border: 'border-rose-500/30' },
  Entertainment: { bg: 'bg-violet-500/15',   text: 'text-violet-400',  border: 'border-violet-500/30' },
  Other:         { bg: 'bg-neutral-500/15',  text: 'text-neutral-400', border: 'border-neutral-500/30' },
};

export default function ExpenseCard({ expense, onEdit, onDelete }) {
  const style = CATEGORY_STYLES[expense.category] || CATEGORY_STYLES.Other;

  const formattedDate = new Date(expense.date + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="group bg-brand-card border border-neutral-800 rounded-2xl p-5 shadow-lg hover:shadow-2xl hover:shadow-black/40 hover:border-neutral-700 hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col gap-4 relative overflow-hidden cursor-default">
      {/* Subtle top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-orange/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Decorative background glow on hover */}
      <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-brand-orange/[0.03] group-hover:bg-brand-orange/[0.06] blur-3xl transition-all duration-500 pointer-events-none"></div>

      {/* Top row: Title + Amount */}
      <div className="flex items-start justify-between gap-3 relative">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-brand-white truncate group-hover:text-brand-orange transition-colors duration-300">{expense.title}</h3>
          <div className="flex items-center gap-2 mt-1.5">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-all duration-300 ${style.bg} ${style.text} ${style.border}`}>
              {expense.category}
            </span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <span className="text-2xl font-extrabold text-brand-orange tracking-tight transition-all duration-300 inline-block group-hover:scale-105 group-hover:drop-shadow-[0_2px_8px_rgba(249,115,22,0.3)]">
            ${Number(expense.amount).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Date */}
      <div className="flex items-center gap-2 text-sm text-neutral-400">
        <CalendarDays className="w-4 h-4 text-neutral-500 transition-colors duration-300 group-hover:text-neutral-400" />
        <span>{formattedDate}</span>
      </div>

      {/* Notes (if any) */}
      {expense.notes && (
        <div className="flex items-start gap-2 bg-neutral-900/60 rounded-xl px-3.5 py-3 border border-neutral-800/50 transition-all duration-300 group-hover:border-neutral-700/50 group-hover:bg-neutral-900/80">
          <StickyNote className="w-4 h-4 text-neutral-500 mt-0.5 shrink-0" />
          <p className="text-sm text-neutral-400 leading-relaxed line-clamp-2">{expense.notes}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2.5 pt-3 border-t border-neutral-800/60 mt-auto">
        <button
          onClick={() => onEdit(expense)}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold bg-brand-darkblue/60 text-blue-300 hover:bg-brand-darkblue hover:text-blue-200 border border-blue-900/40 hover:border-blue-700/60 transition-all duration-200 active:scale-[0.96] hover:shadow-md hover:shadow-blue-900/20 hover:-translate-y-0.5"
          id={`edit-expense-${expense.id}`}
        >
          <Pencil className="w-3.5 h-3.5" />
          Edit
        </button>
        <button
          onClick={() => onDelete(expense.id)}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold bg-red-950/50 text-red-400 hover:bg-red-900/60 hover:text-red-300 border border-red-900/40 hover:border-red-700/60 transition-all duration-200 active:scale-[0.96] hover:shadow-md hover:shadow-red-900/20 hover:-translate-y-0.5"
          id={`delete-expense-${expense.id}`}
        >
          <Trash2 className="w-3.5 h-3.5" />
          Delete
        </button>
      </div>
    </div>
  );
}
