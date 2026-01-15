# AI Bucket List App

A beautiful, AI-powered bucket list application built with React, Vite, and Tailwind CSS. Chat naturally with Claude AI to add items to your bucket list, which are automatically enriched with descriptions, categories, and beautiful images from Unsplash.

## Features

### Chat Interface
- Natural conversation with Claude AI
- Perplexity-inspired clean design
- User messages on right, Claude responses on left
- Intelligent extraction of bucket list items from conversation

### AI-Powered Item Creation
Claude automatically extracts and enriches items with:
- **Title**: Clean, concise version of your goal
- **Category**: Auto-categorized (Travel, Food, Adventure, Cultural, Fitness, Learning, Career, Personal)
- **Description**: 2-3 sentences with helpful context from Claude's knowledge
- **Location**: City, Country (when applicable)
- **Target Date**: Interpreted from conversation ("next summer" → "Summer 2025")
- **Images**: Automatically fetched from Unsplash based on the item title

### Bucket List Cards
Beautiful Pinterest/Raindrop.io style cards featuring:
- Auto-fetched images from Unsplash
- Item number badge (#1, #2, etc.)
- Colored category badges
- Location with 📍 icon
- Target date with 🎯 icon
- Completion checkbox with timestamp
- Edit functionality
- Delete option
- Responsive grid layout (1-4 columns based on screen size)

### Filtering
- **All**: View all items
- **By Category**: Filter by Travel, Food, Adventure, etc.
- **By Year**: Filter by target year or "No Date"

### Data Persistence
- Automatically saves to local storage
- All data persists between sessions
- No backend required

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Anthropic API key ([Get one here](https://console.anthropic.com/))
- Unsplash API key (optional - [Get one here](https://unsplash.com/developers))

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd bucket-list-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your API keys:
   ```
   VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here
   VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
   ```

   **Note**: If you don't provide an Anthropic API key, you'll be prompted to enter it when you send your first message. The Unsplash key is optional - the app will use a fallback image source if not provided.

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

## Usage

### Adding Items
1. Type naturally in the chat interface, e.g., "I want to visit the Eiffel Tower"
2. Claude will ask clarifying questions if needed
3. Once enough information is gathered, a new card appears in your bucket list
4. The card is automatically enriched with images, descriptions, and categorization

### Managing Items
- **Complete**: Click the checkbox to mark an item as complete (adds timestamp)
- **Edit**: Click the pencil icon to edit any field
- **Delete**: Click the trash icon to remove an item
- **Filter**: Use the filter buttons to view items by category or year

### Example Conversations
- "I want to learn to surf in Bali"
- "Add hiking Machu Picchu to my bucket list, I want to do it next summer"
- "I'd love to eat authentic pasta in Rome"
- "Run a marathon - maybe in 2026"

## Tech Stack

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Claude API**: AI conversation and item extraction
- **Unsplash API**: Automatic image fetching
- **Local Storage**: Data persistence

## Project Structure

```
bucket-list-app/
├── src/
│   ├── components/
│   │   ├── ChatInterface.jsx      # Chat UI and message handling
│   │   ├── CardGrid.jsx           # Grid layout and item management
│   │   ├── FilterBar.jsx          # Category and year filtering
│   │   └── BucketListCard.jsx     # Individual card component
│   ├── services/
│   │   ├── claudeApi.js           # Claude API integration
│   │   └── unsplashApi.js         # Unsplash API integration
│   ├── App.jsx                    # Main app component
│   ├── App.css                    # Custom styles
│   └── index.css                  # Tailwind directives
├── .env.example                   # Example environment variables
├── tailwind.config.js             # Tailwind configuration
├── vite.config.js                 # Vite configuration
└── package.json                   # Dependencies
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready to deploy to any static hosting service.

## Deployment

This app can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Remember to set your environment variables in your hosting platform's settings.

## Future Enhancements (Phase 2+)

- Export bucket list as PDF or image
- Share individual items or entire list
- Collaborative bucket lists
- Import from other sources
- Advanced statistics and insights
- Reminders and notifications
- Photo uploads for completed items
- Map view for location-based items

## License

MIT

## Acknowledgments

- Built with [Claude](https://www.anthropic.com/) by Anthropic
- Images from [Unsplash](https://unsplash.com/)
- Inspired by Perplexity and Raindrop.io's clean design
