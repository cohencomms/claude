import { useState, useEffect } from 'react'
import ChatInterface from './components/ChatInterface'
import CardGrid from './components/CardGrid'
import './App.css'

function App() {
  const [bucketListItems, setBucketListItems] = useState([])
  const [messages, setMessages] = useState([])
  const [filter, setFilter] = useState({ type: 'all', value: null })

  // Load data from local storage on mount
  useEffect(() => {
    const savedItems = localStorage.getItem('bucketListItems')
    const savedMessages = localStorage.getItem('chatMessages')

    if (savedItems) {
      setBucketListItems(JSON.parse(savedItems))
    }
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages))
    }
  }, [])

  // Save to local storage whenever items or messages change
  useEffect(() => {
    localStorage.setItem('bucketListItems', JSON.stringify(bucketListItems))
  }, [bucketListItems])

  useEffect(() => {
    localStorage.setItem('chatMessages', JSON.stringify(messages))
  }, [messages])

  const addBucketListItem = (item) => {
    const newItem = {
      id: Date.now(),
      number: bucketListItems.length + 1,
      completed: false,
      completedDate: null,
      ...item
    }
    setBucketListItems([...bucketListItems, newItem])
  }

  const updateBucketListItem = (id, updates) => {
    setBucketListItems(bucketListItems.map(item =>
      item.id === id ? { ...item, ...updates } : item
    ))
  }

  const deleteBucketListItem = (id) => {
    setBucketListItems(bucketListItems.filter(item => item.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Chat Interface Section */}
      <div className="sticky top-0 z-10 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <ChatInterface
            messages={messages}
            setMessages={setMessages}
            onAddItem={addBucketListItem}
          />
        </div>
      </div>

      {/* Card Grid Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <CardGrid
          items={bucketListItems}
          filter={filter}
          setFilter={setFilter}
          onUpdateItem={updateBucketListItem}
          onDeleteItem={deleteBucketListItem}
        />
      </div>
    </div>
  )
}

export default App
