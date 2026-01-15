import { useState } from 'react'

function FilterBar({ items, filter, setFilter }) {
  const [activeDropdown, setActiveDropdown] = useState(null)

  // Extract unique categories and years from items
  const categories = [...new Set(items.map(item => item.category).filter(Boolean))]
  const years = [...new Set(
    items
      .filter(item => item.targetDate)
      .map(item => {
        const match = item.targetDate.match(/\d{4}/)
        return match ? match[0] : null
      })
      .filter(Boolean)
  )].sort()

  const hasNoDateItems = items.some(item => !item.targetDate)

  return (
    <div className="mb-6 flex gap-2 flex-wrap">
      {/* All Button */}
      <button
        onClick={() => setFilter({ type: 'all', value: null })}
        className={`px-4 py-2 rounded-full font-medium transition-colors ${
          filter.type === 'all'
            ? 'bg-blue-600 text-white'
            : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
        }`}
      >
        All
      </button>

      {/* Category Filter */}
      {categories.length > 0 && (
        <div className="relative">
          <button
            onClick={() => setActiveDropdown(activeDropdown === 'category' ? null : 'category')}
            className={`px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-2 ${
              filter.type === 'category'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
            }`}
          >
            {filter.type === 'category' ? filter.value : 'By Category'}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {activeDropdown === 'category' && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setActiveDropdown(null)}
              />
              <div className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-lg border border-slate-200 py-2 min-w-[160px] z-20">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => {
                      setFilter({ type: 'category', value: category })
                      setActiveDropdown(null)
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-slate-100 text-slate-700"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Year Filter */}
      {(years.length > 0 || hasNoDateItems) && (
        <div className="relative">
          <button
            onClick={() => setActiveDropdown(activeDropdown === 'year' ? null : 'year')}
            className={`px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-2 ${
              filter.type === 'year'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
            }`}
          >
            {filter.type === 'year' ? (filter.value === 'no-date' ? 'No Date' : filter.value) : 'By Year'}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {activeDropdown === 'year' && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setActiveDropdown(null)}
              />
              <div className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-lg border border-slate-200 py-2 min-w-[160px] z-20">
                {years.map(year => (
                  <button
                    key={year}
                    onClick={() => {
                      setFilter({ type: 'year', value: year })
                      setActiveDropdown(null)
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-slate-100 text-slate-700"
                  >
                    {year}
                  </button>
                ))}
                {hasNoDateItems && (
                  <button
                    onClick={() => {
                      setFilter({ type: 'year', value: 'no-date' })
                      setActiveDropdown(null)
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-slate-100 text-slate-700"
                  >
                    No Date
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default FilterBar
