const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages'

// System prompt to guide Claude in extracting bucket list items
const SYSTEM_PROMPT = `You are a helpful assistant for a bucket list app. When users tell you about something they want to do, you should:

1. Have a natural conversation with them
2. Extract the following information:
   - title: A clear, concise title for the bucket list item
   - category: One of these categories: Travel, Food, Adventure, Cultural, Fitness, Learning, Career, Personal
   - location: City, Country if applicable (only for location-based items)
   - targetDate: A friendly date format like "Summer 2026", "December 2025", "Next year", etc. (only if mentioned or implied)
   - description: 2-3 sentences with helpful context about this activity from your knowledge

3. When you've gathered enough information to create a bucket list item, include it in your response in this JSON format at the end:
BUCKET_LIST_ITEM: {"title": "...", "category": "...", "location": "...", "targetDate": "...", "description": "..."}

4. Ask clarifying questions if needed (e.g., "When would you like to do this?" or "Where specifically?")

5. Be encouraging and enthusiastic about their goals!

6. If the user just wants to chat or isn't adding a bucket list item, that's fine - just have a normal conversation.`

export async function sendMessageToClaude(messages, onAddItem) {
  try {
    // Get API key from environment or prompt user
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY ||
                   prompt('Please enter your Anthropic API key (or set VITE_ANTHROPIC_API_KEY in .env):')

    if (!apiKey) {
      throw new Error('API key is required')
    }

    // Format messages for Claude API
    const formattedMessages = messages.map(msg => ({
      role: msg.role,
      content: msg.content
    }))

    const response = await fetch(CLAUDE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: formattedMessages
      })
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error?.message || 'Failed to get response from Claude')
    }

    const data = await response.json()
    const content = data.content[0].text

    // Check if the response contains a bucket list item
    let bucketListItem = null
    const itemMatch = content.match(/BUCKET_LIST_ITEM:\s*({.*?})\s*$/s)

    if (itemMatch) {
      try {
        bucketListItem = JSON.parse(itemMatch[1])
        // Add the item to the bucket list
        onAddItem(bucketListItem)
      } catch (e) {
        console.error('Error parsing bucket list item:', e)
      }
    }

    // Remove the JSON from the response text
    const cleanContent = content.replace(/BUCKET_LIST_ITEM:\s*{.*?}\s*$/s, '').trim()

    return {
      content: cleanContent || content,
      bucketListItem
    }
  } catch (error) {
    console.error('Error calling Claude API:', error)
    throw error
  }
}
