import { Pencil, Trash2, Clock } from 'lucide-react';

const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date));
};

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div
      className="note-card group animate-fade-in"
      style={{ borderTop: `4px solid ${note.color}` }}
    >
      {/* Action buttons — appear on hover */}
      <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        <button
          onClick={(e) => { e.stopPropagation(); onEdit(note); }}
          className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-violet-100 dark:hover:bg-violet-900/30 hover:text-violet-600 transition-all"
          aria-label="Edit note"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(note._id); }}
          className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-500 transition-all"
          aria-label="Delete note"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Color dot */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: note.color }} />
        <span className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wide">Note</span>
      </div>

      {/* Title */}
      <h3 className="font-semibold text-gray-800 dark:text-gray-100 text-base leading-snug mb-2 pr-14 line-clamp-2">
        {note.title}
      </h3>

      {/* Content */}
      {note.content && (
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed line-clamp-4 mb-4">
          {note.content}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center gap-1.5 text-gray-400 dark:text-gray-500 text-xs mt-auto pt-2 border-t border-gray-100 dark:border-gray-700">
        <Clock className="w-3 h-3" />
        <span>{formatDate(note.updatedAt)}</span>
      </div>
    </div>
  );
}
