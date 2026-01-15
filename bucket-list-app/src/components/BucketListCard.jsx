import { useState, useEffect } from 'react'
import { fetchUnsplashImage } from '../services/unsplashApi'

const CATEGORY_COLORS = {
  Travel: 'bg-blue-100 text-blue-700',
  Food: 'bg-orange-100 text-orange-700',
  Adventure: 'bg-green-100 text-green-700',
  Cultural: 'bg-purple-100 text-purple-700',
  Fitness: 'bg-red-100 text-red-700',
  Learning: 'bg-yellow-100 text-yellow-700',
  Career: 'bg-indigo-100 text-indigo-700',
  Personal: 'bg-pink-100 text-pink-700',
  default: 'bg-slate-100 text-slate-700'
}

function BucketListCard({ item, isEditing, onEdit, onCancelEdit, onUpdate, onDelete }) {
  const [imageUrl, setImageUrl] = useState(item.imageUrl || '')
  const [editForm, setEditForm] = useState(item)
  const [imageLoading, setImageLoading] = useState(false)

  useEffect(() => {
    if (!item.imageUrl && item.title) {
      setImageLoading(true)
      fetchUnsplashImage(item.title)
        .then(url => {
          setImageUrl(url)
          onUpdate(item.id, { imageUrl: url })
        })
        .catch(err => console.error('Error fetching image:', err))
        .finally(() => setImageLoading(false))
    }
  }, [item.id, item.title])

  const handleSave = () => {
    onUpdate(item.id, editForm)
    onCancelEdit()
  }

  const handleToggleComplete = () => {
    onUpdate(item.id, {
      completed: !item.completed,
      completedDate: !item.completed ? new Date().toISOString() : null
    })
  }

  const categoryColor = CATEGORY_COLORS[item.category] || CATEGORY_COLORS.default

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl shadow-md p-4 border border-slate-200">
        <div className="space-y-3">
          <input
            type="text"
            value={editForm.title}
            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Title"
          />
          <input
            type="text"
            value={editForm.category || ''}
            onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Category"
          />
          <input
            type="text"
            value={editForm.location || ''}
            onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Location"
          />
          <input
            type="text"
            value={editForm.targetDate || ''}
            onChange={(e) => setEditForm({ ...editForm, targetDate: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Target Date (e.g., Summer 2026)"
          />
          <textarea
            value={editForm.description || ''}
            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Description"
            rows="3"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Save
            </button>
            <button
              onClick={onCancelEdit}
              className="flex-1 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${
      item.completed ? 'opacity-75' : ''
    }`}>
      {/* Image */}
      <div className="relative h-48 bg-slate-200">
        {imageLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="animate-spin h-8 w-8 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        ) : imageUrl ? (
          <img
            src={imageUrl}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="h-12 w-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* Item Number Badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 font-bold text-sm text-slate-700">
          #{item.number}
        </div>

        {/* Edit Button */}
        <button
          onClick={onEdit}
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors"
        >
          <svg className="w-4 h-4 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="font-bold text-lg text-slate-800 mb-2 line-clamp-2">
          {item.title}
        </h3>

        {/* Category Badge */}
        {item.category && (
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${categoryColor}`}>
            {item.category}
          </span>
        )}

        {/* Location */}
        {item.location && (
          <div className="flex items-center gap-1 text-sm text-slate-600 mb-2">
            <span>📍</span>
            <span>{item.location}</span>
          </div>
        )}

        {/* Target Date */}
        {item.targetDate && (
          <div className="flex items-center gap-1 text-sm text-slate-600 mb-3">
            <span>🎯</span>
            <span>{item.targetDate}</span>
          </div>
        )}

        {/* Description */}
        {item.description && (
          <p className="text-sm text-slate-600 mb-4 line-clamp-3">
            {item.description}
          </p>
        )}

        {/* Completion */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-200">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              checked={item.completed}
              onChange={handleToggleComplete}
              className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <span className="text-sm text-slate-600 group-hover:text-slate-800">
              {item.completed ? 'Completed' : 'Mark complete'}
            </span>
          </label>

          {/* Delete Button */}
          <button
            onClick={() => onDelete(item.id)}
            className="text-slate-400 hover:text-red-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>

        {/* Completion Date */}
        {item.completed && item.completedDate && (
          <div className="mt-2 text-xs text-green-600 flex items-center gap-1">
            <span>✅</span>
            <span>
              Completed on {new Date(item.completedDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export default BucketListCard
