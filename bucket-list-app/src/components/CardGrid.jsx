import { useState } from 'react'
import BucketListCard from './BucketListCard'
import FilterBar from './FilterBar'

function CardGrid({ items, filter, setFilter, onUpdateItem, onDeleteItem }) {
  const [editingId, setEditingId] = useState(null)

  // Filter items based on current filter
  const filteredItems = items.filter(item => {
    if (filter.type === 'all') return true
    if (filter.type === 'category') return item.category === filter.value
    if (filter.type === 'year') {
      if (filter.value === 'no-date') return !item.targetDate
      return item.targetDate && item.targetDate.includes(filter.value)
    }
    return true
  })

  return (
    <div>
      {/* Header with count */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          My Bucket List
          <span className="ml-3 text-lg font-normal text-slate-500">
            ({filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'})
          </span>
        </h2>
      </div>

      {/* Filter Bar */}
      <FilterBar
        items={items}
        filter={filter}
        setFilter={setFilter}
      />

      {/* Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-16">
          <svg
            className="mx-auto h-24 w-24 text-slate-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-slate-700">No items yet</h3>
          <p className="mt-2 text-slate-500">
            Start a conversation above to add items to your bucket list!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <BucketListCard
              key={item.id}
              item={item}
              isEditing={editingId === item.id}
              onEdit={() => setEditingId(item.id)}
              onCancelEdit={() => setEditingId(null)}
              onUpdate={onUpdateItem}
              onDelete={onDeleteItem}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default CardGrid
