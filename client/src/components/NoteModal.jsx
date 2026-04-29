import { useState, useEffect } from 'react';
import { X, Save, Loader2 } from 'lucide-react';

const COLORS = [
  { hex: '#6366f1', label: 'Indigo' },
  { hex: '#8b5cf6', label: 'Violet' },
  { hex: '#ec4899', label: 'Pink' },
  { hex: '#f59e0b', label: 'Amber' },
  { hex: '#10b981', label: 'Emerald' },
  { hex: '#3b82f6', label: 'Blue' },
  { hex: '#ef4444', label: 'Red' },
  { hex: '#14b8a6', label: 'Teal' }
];

export default function NoteModal({ isOpen, onClose, onSave, editNote }) {
  const [form, setForm] = useState({ title: '', content: '', color: '#6366f1' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editNote) {
      setForm({ title: editNote.title, content: editNote.content, color: editNote.color });
    } else {
      setForm({ title: '', content: '', color: '#6366f1' });
    }
  }, [editNote, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setLoading(true);
    await onSave(form);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-white dark:bg-gray-800 rounded-3xl shadow-2xl animate-scale-in overflow-hidden">
        {/* Color accent header */}
        <div className="h-1.5 w-full" style={{ backgroundColor: form.color }} />

        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">
              {editNote ? 'Edit Note' : 'New Note'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-600 dark:hover:text-gray-200 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Note title..."
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600
                         bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-white
                         placeholder-gray-400 dark:placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent
                         transition-all duration-200 font-medium text-lg"
              autoFocus
            />

            {/* Content */}
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="Write your note here..."
              rows={5}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600
                         bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-white
                         placeholder-gray-400 dark:placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent
                         transition-all duration-200 resize-none text-sm leading-relaxed"
            />

            {/* Color picker */}
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Note color</p>
              <div className="flex gap-2 flex-wrap">
                {COLORS.map(({ hex, label }) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setForm({ ...form, color: hex })}
                    className={`w-7 h-7 rounded-full transition-all duration-150 ${
                      form.color === hex
                        ? 'scale-125 ring-2 ring-offset-2 ring-gray-400 dark:ring-offset-gray-800'
                        : 'hover:scale-110'
                    }`}
                    style={{ backgroundColor: hex }}
                    aria-label={label}
                  />
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300
                           hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !form.title.trim()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white
                           bg-gradient-to-r from-violet-600 to-indigo-600
                           hover:from-violet-500 hover:to-indigo-500
                           disabled:opacity-50 disabled:cursor-not-allowed
                           transition-all shadow-md hover:shadow-violet-500/30"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {loading ? 'Saving...' : editNote ? 'Save Changes' : 'Create Note'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
