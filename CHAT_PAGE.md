# Chat Page Documentation

## 🤖 AI Chat Interface

### Design Overview

The chat page matches the exact design from your reference image with:

- Clean, modern messaging interface
- Bot avatar at the top center
- Message bubbles (bot: white, user: purple)
- Suggested prompts for quick interactions
- Bottom input bar with voice and send options

### Features

#### **Header**

- ✅ Back button (chevron-left)
- ✅ Bot avatar (circular, 48px)
- ✅ Bot name: "StarryAI bot"
- ✅ Handle: "@Official"
- ✅ Action buttons: Call, Video, More (ellipsis)

#### **Chat Area**

- ✅ Large bot avatar at top (128px, centered)
- ✅ Welcome message from bot
- ✅ Message bubbles:
  - Bot messages: White background, gray text, left-aligned
  - User messages: Purple (#5B5FEF), white text, right-aligned
- ✅ Soft shadows on bot messages
- ✅ Auto-scroll to latest message

#### **Suggested Prompts**

Initial conversation starters shown on first load:

1. "Customize a savings plan for me."
2. "Have a healthy meal."
3. "U.S. travel plans for 2024."

Tapping a prompt fills the input field.

#### **Input Bar**

- ✅ Light gray background (#F5F5F7)
- ✅ Rounded-full container
- ✅ Text input: "Send message..." placeholder
- ✅ Microphone icon (voice input)
- ✅ Send button: Purple circle with plus icon
- ✅ Multiline support (up to 500 chars)

### Color Scheme

```
Background: #F5F5F7 (Light gray)
Header: White with border
Bot Messages: White (#FFFFFF)
User Messages: Purple (#5B5FEF)
Text: Gray-900 / White
Icons: Black / Gray-500
Input Bar: Light gray (#F5F5F7)
Send Button: Purple (#5B5FEF)
```

### Typography

```
Bot Name: 17px, Semibold
Handle: 13px, Gray-500
Messages: 15px, Regular
Input: 15px, Regular
```

### Message Structure

```javascript
{
  id: number,
  type: 'bot' | 'user',
  text: string,
  timestamp: Date
}
```

### Usage

#### Navigate to Chat:

```javascript
router.push("/(tabs)/chat");
```

#### Send a Message:

User types → Presses send → Message added to chat
Bot auto-responds after 1 second (simulated)

#### Suggested Prompts:

Tap any prompt → Fills input field → User can edit/send

### File Location

```
app/
└── (tabs)/
    ├── _layout.jsx    # Updated with chat tab
    ├── index.jsx      # Home
    ├── chat.jsx       # ✨ Chat interface
    └── explore.jsx    # Explore
```

### Tab Navigation

The app now has 3 tabs:

1. 🏠 Home
2. 💬 Chat (NEW!)
3. 🚀 Explore

### Customization

#### Add More Suggested Prompts:

```javascript
const suggestedPrompts = [
  "Your custom prompt 1",
  "Your custom prompt 2",
  "Your custom prompt 3",
];
```

#### Connect Real Bot API:

Replace the `handleSend` function's setTimeout with:

```javascript
const handleSend = async () => {
  if (message.trim()) {
    // Add user message
    const userMessage = {
      /* ... */
    };
    setMessages([...messages, userMessage]);
    setMessage("");

    // Call your API
    const response = await fetch("YOUR_BOT_API_URL", {
      method: "POST",
      body: JSON.stringify({ message: message }),
    });
    const data = await response.json();

    // Add bot response
    const botResponse = {
      id: messages.length + 2,
      type: "bot",
      text: data.response,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, botResponse]);
  }
};
```

#### Change Bot Avatar:

Replace in header and chat area:

```javascript
<Image
  source={require("../../assets/images/YOUR_BOT_AVATAR.png")}
  // or use URL: source={{ uri: 'https://...' }}
/>
```

### User Experience Flow

1. User opens chat tab
2. Sees welcome message + avatar
3. Views suggested prompts
4. Taps prompt or types custom message
5. Sends message (+ icon button)
6. Bot responds automatically
7. Conversation continues...

### Responsive Design

- ✅ Keyboard avoiding view
- ✅ Auto-scroll to new messages
- ✅ Multiline input support
- ✅ Message bubbles max-width 75%
- ✅ Safe area for notch/home indicator

### Accessibility

- Clear visual hierarchy
- Readable font sizes
- High contrast colors
- Touch targets (44px minimum)
- Semantic structure

## 🎨 Design Highlights

### Exact Match to Reference

- Header layout and spacing
- Avatar size and positioning
- Message bubble styling
- Input bar design
- Icon placement
- Color scheme
- Typography

### Professional Polish

- Subtle shadows
- Smooth animations
- Clean borders
- Proper spacing
- Consistent rounding

## 🚀 Next Steps

To enhance the chat:

1. **Real-time messaging** - WebSocket connection
2. **Message history** - Persist with AsyncStorage
3. **Typing indicators** - Show when bot is responding
4. **Media support** - Images, files, voice messages
5. **Message reactions** - Like, love, etc.
6. **Read receipts** - Seen indicators
7. **Chat history** - View past conversations
8. **Multiple bots** - Switch between different AI assistants

## 💡 Tips

- Keep bot responses concise and helpful
- Use suggested prompts to guide users
- Add personality to bot messages (emojis, friendly tone)
- Handle errors gracefully
- Show loading state while bot thinks
- Allow users to edit/delete messages
- Add conversation context memory
