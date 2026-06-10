import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const CATEGORIES = [
  'Food', 'Transport', 'Utilities', 'Shopping', 'Health', 'Entertainment', 'Other'
];

export default function ExpenseModal({ isOpen, onClose, onSubmit, initialData = null }) {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: '',
    date: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});

  // Reset form or populate with initialData when modal opens
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({ ...initialData });
      } else {
        setFormData({
          title: '',
          amount: '',
          category: '',
          date: new Date().toISOString().split('T')[0], // default to today
          notes: '',
        });
      }
      setErrors({});
    }
  }, [isOpen, initialData]);

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    
    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else if (Number(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    }
    
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.date) newErrors.date = 'Date is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm modal-overlay-enter"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div 
        className="bg-brand-card border border-neutral-800 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col modal-content-enter"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="bg-brand-darkblue px-6 py-4 flex items-center justify-between shadow-md relative z-10">
          <h2 className="text-xl font-bold text-brand-white tracking-tight">
            {initialData ? 'Edit Expense' : 'Add New Expense'}
          </h2>
          <button 
            onClick={onClose}
            className="text-neutral-300 hover:text-white transition-all duration-200 p-1.5 rounded-lg hover:bg-white/10 hover:rotate-90 active:scale-90"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5 overflow-y-auto max-h-[80vh]">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-neutral-300 mb-1.5">
              Title <span className="text-brand-orange">*</span>
            </label>
            <input 
              type="text" 
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={`w-full bg-neutral-900 border ${errors.title ? 'border-red-500 focus:ring-red-500/50' : 'border-neutral-700 focus:ring-brand-orange/50 focus:border-brand-orange'} rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 transition-all duration-200 placeholder:text-neutral-600 hover:border-neutral-600`}
              placeholder="e.g., Groceries"
            />
            {errors.title && <p className="text-red-500 text-xs mt-1.5 font-medium animate-slide-down">{errors.title}</p>}
          </div>

          {/* Amount & Category Row */}
          <div className="flex gap-4 sm:flex-row flex-col">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-neutral-300 mb-1.5">
                Amount <span className="text-brand-orange">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 font-semibold">$</span>
                <input 
                  type="number" 
                  name="amount"
                  step="0.01"
                  min="0"
                  value={formData.amount}
                  onChange={handleChange}
                  className={`w-full bg-neutral-900 border ${errors.amount ? 'border-red-500 focus:ring-red-500/50' : 'border-neutral-700 focus:ring-brand-orange/50 focus:border-brand-orange'} rounded-xl pl-8 pr-4 py-2.5 text-white focus:outline-none focus:ring-2 transition-all duration-200 placeholder:text-neutral-600 hover:border-neutral-600`}
                  placeholder="0.00"
                />
              </div>
              {errors.amount && <p className="text-red-500 text-xs mt-1.5 font-medium animate-slide-down">{errors.amount}</p>}
            </div>

            <div className="flex-1">
              <label className="block text-sm font-semibold text-neutral-300 mb-1.5">
                Category <span className="text-brand-orange">*</span>
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full bg-neutral-900 border ${errors.category ? 'border-red-500 focus:ring-red-500/50' : 'border-neutral-700 focus:ring-brand-orange/50 focus:border-brand-orange'} rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 transition-all duration-200 appearance-none cursor-pointer hover:border-neutral-600`}
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                  backgroundPosition: `right 0.5rem center`,
                  backgroundRepeat: `no-repeat`,
                  backgroundSize: `1.5em 1.5em`,
                  paddingRight: `2.5rem`
                }}
              >
                <option value="" disabled className="text-neutral-500">Select...</option>
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <p className="text-red-500 text-xs mt-1.5 font-medium animate-slide-down">{errors.category}</p>}
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-semibold text-neutral-300 mb-1.5">
              Date <span className="text-brand-orange">*</span>
            </label>
            <input 
              type="date" 
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={`w-full bg-neutral-900 border ${errors.date ? 'border-red-500 focus:ring-red-500/50' : 'border-neutral-700 focus:ring-brand-orange/50 focus:border-brand-orange'} rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 transition-all duration-200 [color-scheme:dark] hover:border-neutral-600`}
            />
            {errors.date && <p className="text-red-500 text-xs mt-1.5 font-medium animate-slide-down">{errors.date}</p>}
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-neutral-300 mb-1.5">
              Notes <span className="text-neutral-500 font-normal text-xs ml-1">(Optional)</span>
            </label>
            <textarea 
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
              className="w-full bg-neutral-900 border border-neutral-700 focus:border-brand-orange rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all duration-200 resize-none placeholder:text-neutral-600 hover:border-neutral-600"
              placeholder="Any additional details..."
            ></textarea>
          </div>

          {/* Actions */}
          <div className="mt-2 pt-4 border-t border-neutral-800 flex gap-3 justify-end">
            <button 
              type="button" 
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl font-medium text-neutral-300 hover:text-white hover:bg-neutral-800 transition-all duration-200 active:scale-95"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="bg-brand-orange hover:bg-orange-600 text-brand-white px-6 py-2.5 rounded-xl font-semibold transition-all duration-200 shadow-md shadow-brand-orange/20 hover:shadow-lg hover:shadow-brand-orange/30 active:scale-95 hover:-translate-y-0.5 flex items-center gap-2"
            >
              {initialData ? 'Update Expense' : 'Save Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
