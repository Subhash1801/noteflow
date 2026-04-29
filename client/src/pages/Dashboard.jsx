import { useState, useEffect, useCallback } from 'react';
import { Plus, Search, StickyNote, Loader2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import NoteCard from '../components/NoteCard';
import NoteModal from '../components/NoteModal';
import { notesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editNote, setEditNote] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const { user } = useAuth();

  const fetchNotes = useCallback(async (q = '') => {
    try {
      const res = await notesAPI.getAll(q);
      setNotes(res.data.notes);
    } catch {
      toast.error('Failed to load notes.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => fetchNotes(search), 400);
    return () => clearTimeout(timer);
  }, [search, fetchNotes]);

  const handleOpenCreate = () => {
    setEditNote(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (note) => {
    setEditNote(note);
    setModalOpen(true);
  };

  const handleSave = async (form) => {
    try {
      if (editNote) {
        const res = await notesAPI.update(editNote._id, form);
        setNotes(prev => prev.map(n => n._id === editNote._id ? res.data.note : n));
        toast.success('Note updated!');
      } else {
        const res = await notesAPI.create(form);
        setNotes(prev => [res.data.note, ...prev]);
        toast.success('Note created!');
      }
      setModalOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save note.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note?')) return;
    setDeleting(id);
    try {
      await notesAPI.delete(id);
      setNotes(prev => prev.filter(n => n._id !== id));
      toast.success('Note deleted.');
    } catch {
      toast.error('Failed to delete note.');
    } finally {
      setDeleting(null);
    }
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Welcome banner */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            {greeting()}, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {notes.length > 0 ? `You have ${notes.length} note${notes.length !== 1 ? 's' : ''}.` : 'Start capturing your thoughts.'}
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700
                         bg-white dark:bg-gray-800 text-gray-800 dark:text-white
                         placeholder-gray-400 dark:placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent
                         transition-all text-sm"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* New note button */}
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white text-sm
                       bg-gradient-to-r from-violet-600 to-indigo-600
                       hover:from-violet-500 hover:to-indigo-500
                       shadow-lg hover:shadow-violet-500/30
                       transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Note
          </button>
        </div>

        {/* Notes grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3">
            <Loader2 className="w-8 h-8 text-violet-600 animate-spin" />
            <p className="text-gray-400 text-sm">Loading your notes...</p>
          </div>
        ) : notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 animate-fade-in">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/30 dark:to-indigo-900/30 flex items-center justify-center">
              <StickyNote className="w-9 h-9 text-violet-500" />
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                {search ? 'No notes found' : 'No notes yet'}
              </p>
              <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">
                {search ? `No notes match "${search}"` : 'Click "New Note" to create your first note!'}
              </p>
            </div>
            {!search && (
              <button
                onClick={handleOpenCreate}
                className="mt-2 flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white text-sm
                           bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500
                           shadow-lg transition-all active:scale-[0.98]"
              >
                <Plus className="w-4 h-4" /> Create your first note
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {notes.map(note => (
              <div key={note._id} className={`transition-opacity duration-200 ${deleting === note._id ? 'opacity-40 pointer-events-none' : ''}`}>
                <NoteCard
                  note={note}
                  onEdit={handleOpenEdit}
                  onDelete={handleDelete}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* FAB for mobile */}
      <button
        onClick={handleOpenCreate}
        className="fixed bottom-6 right-6 sm:hidden w-14 h-14 rounded-full
                   bg-gradient-to-br from-violet-600 to-indigo-600 text-white
                   shadow-2xl hover:shadow-violet-500/40
                   flex items-center justify-center transition-all
                   active:scale-95"
        aria-label="Create note"
      >
        <Plus className="w-6 h-6" />
      </button>

      <NoteModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        editNote={editNote}
      />
    </div>
  );
}
