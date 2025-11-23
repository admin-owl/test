const express = require('express');
const cors = require('cors');
const { Ollama } = require('ollama');

const app = express();
const port = 3000;

// Initialize Ollama client
const ollama = new Ollama({ host: 'http://localhost:11434' });

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Store conversation history (in production, use a database)
const conversations = new Map();

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    await ollama.list();
    res.json({ status: 'ok', message: 'Ollama is running' });
  } catch (error) {
    res.status(503).json({
      status: 'error',
      message: 'Ollama is not available. Make sure Ollama is running.'
    });
  }
});

// Get available models
app.get('/api/models', async (req, res) => {
  try {
    const models = await ollama.list();
    res.json({
      models: models.models.map(m => ({
        name: m.name,
        size: m.size,
        modified: m.modified_at
      }))
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch models',
      message: error.message
    });
  }
});

// Chat endpoint with streaming support
app.post('/api/chat', async (req, res) => {
  const { message, model = 'llama2', sessionId = 'default' } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    // Get or create conversation history
    if (!conversations.has(sessionId)) {
      conversations.set(sessionId, []);
    }
    const history = conversations.get(sessionId);

    // Add user message to history
    history.push({ role: 'user', content: message });

    // Set headers for streaming
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    let fullResponse = '';

    // Stream response from Ollama
    const stream = await ollama.chat({
      model: model,
      messages: history,
      stream: true,
    });

    for await (const chunk of stream) {
      if (chunk.message?.content) {
        fullResponse += chunk.message.content;
        res.write(`data: ${JSON.stringify({ content: chunk.message.content })}\n\n`);
      }
    }

    // Add assistant response to history
    history.push({ role: 'assistant', content: fullResponse });

    // Keep only last 20 messages to prevent memory issues
    if (history.length > 20) {
      history.splice(0, history.length - 20);
    }

    res.write('data: [DONE]\n\n');
    res.end();

  } catch (error) {
    console.error('Chat error:', error);
    res.write(`data: ${JSON.stringify({
      error: 'Failed to get response from Ollama',
      message: error.message
    })}\n\n`);
    res.end();
  }
});

// Clear conversation history
app.post('/api/clear', (req, res) => {
  const { sessionId = 'default' } = req.body;
  conversations.delete(sessionId);
  res.json({ message: 'Conversation cleared' });
});

// Get conversation history
app.get('/api/history/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  const history = conversations.get(sessionId) || [];
  res.json({ history });
});

// Start server
app.listen(port, () => {
  console.log(`
╔═══════════════════════════════════════════╗
║   AI Chat App with Ollama                 ║
║   Server running on http://localhost:${port}  ║
╚═══════════════════════════════════════════╝

Available endpoints:
  GET  /api/health     - Check Ollama status
  GET  /api/models     - List available models
  POST /api/chat       - Send chat message
  POST /api/clear      - Clear conversation
  GET  /api/history/:id - Get conversation history

Make sure Ollama is running: ollama serve
  `);
});

module.exports = app;
