# 🤖 AI Chat App with Ollama

A modern, real-time chat application powered by Ollama AI models. Features a beautiful web interface with streaming responses, conversation history, and support for multiple AI models.

![Chat App](https://img.shields.io/badge/AI-Ollama-blue)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![Express](https://img.shields.io/badge/Express-4.x-lightgrey)

## ✨ Features

- **Real-time Streaming**: See AI responses as they're generated
- **Multiple Models**: Switch between different Ollama models (Llama 2, Mistral, Code Llama, etc.)
- **Conversation History**: Maintains context across messages
- **Beautiful UI**: Modern, responsive chat interface
- **Session Management**: Separate conversation sessions
- **Health Monitoring**: Real-time Ollama connection status
- **Code Formatting**: Syntax highlighting for code blocks

## 🚀 Quick Start

### Prerequisites

1. **Node.js** (v14 or higher)
   ```bash
   node --version
   ```

2. **Ollama** installed and running
   ```bash
   # Install Ollama (macOS/Linux)
   curl -fsSL https://ollama.ai/install.sh | sh

   # Or download from: https://ollama.ai/download
   ```

3. **Pull an AI model**
   ```bash
   ollama pull llama2
   # Or try other models:
   # ollama pull mistral
   # ollama pull codellama
   # ollama pull phi
   ```

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start Ollama server** (if not already running)
   ```bash
   ollama serve
   ```

3. **Start the chat app**
   ```bash
   node server.js
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

## 📖 Usage

### Starting a Conversation

1. Open the app in your browser
2. Select your preferred AI model from the dropdown
3. Type your message in the input box
4. Press Enter or click "Send"
5. Watch the AI response stream in real-time!

### Switching Models

Click the model selector dropdown in the header to switch between available Ollama models. The app will automatically detect all models you have pulled.

### Clearing Chat

Click the "Clear Chat" button to start a fresh conversation. This resets the conversation history.

## 🛠️ API Endpoints

### Health Check
```http
GET /api/health
```
Check if Ollama is running and accessible.

**Response:**
```json
{
  "status": "ok",
  "message": "Ollama is running"
}
```

### List Models
```http
GET /api/models
```
Get all available Ollama models.

**Response:**
```json
{
  "models": [
    {
      "name": "llama2",
      "size": 3825819519,
      "modified": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Send Chat Message
```http
POST /api/chat
```

**Request Body:**
```json
{
  "message": "Hello, how are you?",
  "model": "llama2",
  "sessionId": "optional-session-id"
}
```

**Response:** Server-Sent Events (SSE) stream
```
data: {"content": "Hello"}
data: {"content": "! I'm"}
data: {"content": " doing well"}
data: [DONE]
```

### Clear Conversation
```http
POST /api/clear
```

**Request Body:**
```json
{
  "sessionId": "session-id-to-clear"
}
```

### Get History
```http
GET /api/history/:sessionId
```

**Response:**
```json
{
  "history": [
    {
      "role": "user",
      "content": "Hello"
    },
    {
      "role": "assistant",
      "content": "Hi! How can I help?"
    }
  ]
}
```

## 🎨 Customization

### Changing the Port

Edit `server.js`:
```javascript
const port = 3000; // Change to your preferred port
```

### Changing Ollama Host

Edit `server.js`:
```javascript
const ollama = new Ollama({ host: 'http://your-ollama-host:11434' });
```

### Styling

Edit `/public/index.html` to customize colors, fonts, and layout. The CSS is embedded in the `<style>` tag.

## 📁 Project Structure

```
ollama-chat-app/
├── server.js              # Express backend server
├── public/
│   └── index.html        # Frontend chat interface
├── package.json          # Dependencies and scripts
└── CHAT_README.md        # This file
```

## 🔧 Configuration

### Environment Variables

You can set these environment variables:

```bash
PORT=3000                          # Server port
OLLAMA_HOST=http://localhost:11434 # Ollama API host
```

### Model Configuration

Available models you can use (must be pulled first):

- `llama2` - Meta's Llama 2 (7B, 13B, 70B)
- `mistral` - Mistral AI's 7B model
- `codellama` - Code-focused Llama model
- `phi` - Microsoft's Phi-2 model
- `mixtral` - Mixtral 8x7B mixture of experts
- `neural-chat` - Intel's chat model
- `starling-lm` - Berkeley's Starling model

Pull a model:
```bash
ollama pull <model-name>
```

## 🐛 Troubleshooting

### "Ollama is not available" error

**Solution:**
```bash
# Make sure Ollama is running
ollama serve

# Check if it's accessible
curl http://localhost:11434/api/tags
```

### "Failed to fetch models" error

**Solution:**
```bash
# Pull at least one model
ollama pull llama2

# Verify models are available
ollama list
```

### Port already in use

**Solution:**
```bash
# Change the port in server.js
# Or kill the process using the port
lsof -ti:3000 | xargs kill
```

### Slow responses

**Possible causes:**
- Large model size (try a smaller model like `phi`)
- Limited CPU/RAM
- Other processes using resources

**Solutions:**
- Use a smaller model: `ollama pull phi`
- Close other applications
- Consider using GPU acceleration if available

## 🚀 Advanced Usage

### Running with PM2 (Production)

```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start server.js --name ollama-chat

# View logs
pm2 logs ollama-chat

# Auto-restart on system reboot
pm2 startup
pm2 save
```

### Docker Deployment

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000
CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t ollama-chat .
docker run -p 3000:3000 --network host ollama-chat
```

### Adding Authentication

Add basic auth middleware in `server.js`:
```javascript
const basicAuth = require('express-basic-auth');

app.use(basicAuth({
  users: { 'admin': 'password123' },
  challenge: true
}));
```

## 📝 Features Roadmap

- [ ] User authentication
- [ ] Persistent storage (database)
- [ ] File upload support
- [ ] Voice input/output
- [ ] Multi-user support
- [ ] Chat export (PDF, TXT)
- [ ] Dark/light theme toggle
- [ ] Mobile app version
- [ ] Custom system prompts
- [ ] Temperature and parameter controls

## 🤝 Contributing

Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🔗 Resources

- [Ollama Documentation](https://github.com/ollama/ollama)
- [Ollama Model Library](https://ollama.ai/library)
- [Express.js Docs](https://expressjs.com/)
- [Server-Sent Events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)

## 💡 Tips

1. **Model Selection**: Start with `llama2` for general chat, use `codellama` for programming questions
2. **Context Length**: The app keeps the last 20 messages for context
3. **Performance**: Smaller models (phi, mistral) respond faster on limited hardware
4. **Prompting**: Be specific and clear in your questions for best results

## ⚡ Quick Commands

```bash
# Start app
node server.js

# Pull a new model
ollama pull mistral

# List all models
ollama list

# Check Ollama status
curl http://localhost:11434/api/tags

# View Ollama logs
journalctl -u ollama -f
```

## 🎯 Example Conversations

**General Chat:**
```
You: What is the capital of France?
AI: The capital of France is Paris...
```

**Code Help (use codellama):**
```
You: Write a Python function to reverse a string
AI: Here's a Python function...
```

**Creative Writing:**
```
You: Write a short story about a robot
AI: Once upon a time...
```

---

**Enjoy chatting with your AI! 🚀**

For issues or questions, check the Ollama documentation or open an issue in this repository.
