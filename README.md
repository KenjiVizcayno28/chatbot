# Programming Tutor AI Chatbot

A full-stack AI chatbot application built with Django REST Framework (backend) and React (frontend) that helps users learn Python, Django, JavaScript, and React.

## Features

- **Specialized Learning**: Expert guidance on Python, Django, JavaScript, and React
- **Friendly Teaching Style**: Clear explanations with analogies and examples
- **Message History**: All conversations are stored in the database
- **Real-time Chat**: Instant responses from the AI tutor
- **Scope Protection**: Strictly refuses to answer questions outside the allowed topics

## Prerequisites

- Python 3.8+
- Node.js 14+
- pip (Python package manager)
- npm (Node package manager)

## Backend Setup

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

Or manually install:
```bash
pip install django djangorestframework django-cors-headers openai python-dotenv
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```
SECRET_KEY=your-secret-key-here
DEBUG=True
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

**Get your API Key:**
1. Go to https://openrouter.ai
2. Sign up for a free account
3. Navigate to your API keys section
4. Copy your API key and paste it in the `.env` file

### 3. Run Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 4. Start the Backend Server

```bash
python manage.py runserver
```

The backend will be running at `http://localhost:8000`

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start the Development Server

```bash
npm start
```

The frontend will open at `http://localhost:3000`

## API Endpoints

### Chat Endpoint
- **URL**: `/api/chat/`
- **Method**: `POST`
- **Request Body**:
```json
{
  "message": "What is a Django model?",
  "conversation_id": "unique-id"
}
```
- **Response**:
```json
{
  "response": "AI's response here...",
  "conversation_id": "unique-id"
}
```

### History Endpoint
- **URL**: `/api/history/?conversation_id=unique-id`
- **Method**: `GET`
- **Response**: Array of all messages in the conversation

## System Prompt

The AI tutor follows a strict system prompt that ensures:
- Only answers questions about Python, Django, JavaScript, and React
- Uses beginner-friendly language
- Provides inline code comments
- Keeps answers focused and concise
- Is encouraging about learning mistakes
- **Refuses ALL other topics** with a specific message

## Project Structure

```
backend/
├── manage.py
├── .env
├── db.sqlite3
├── backend/
│   ├── settings.py (REST Framework & CORS config)
│   ├── urls.py (API routes)
│   ├── wsgi.py
│   └── asgi.py
└── chat/
    ├── models.py (Message model)
    ├── views.py (Chat API logic)
    ├── serializers.py (API serializers)
    └── migrations/

frontend/
├── public/
├── src/
│   ├── App.js (Chat UI component)
│   ├── App.css (Styling)
│   └── index.js
└── package.json
```

## Usage

1. **Start both servers** (backend and frontend)
2. **Open the chat interface** at http://localhost:3000
3. **Type your question** about Python, Django, JavaScript, or React
4. **Get instant responses** from the AI tutor
5. **Chat history** is automatically saved

## Example Questions

✅ **Allowed Topics:**
- "How do I create a Django model?"
- "What are React hooks?"
- "Explain list comprehensions in Python"
- "How do I set up a Django REST API?"
- "What's the difference between useState and useReducer?"

❌ **Blocked Topics:**
- Vue.js, Angular, Svelte
- PHP, Ruby, Java, C++
- Databases, CSS frameworks
- Machine learning, cloud services
- Anything outside Python, Django, JavaScript, React

## Troubleshooting

### Backend won't start
```bash
python manage.py migrate
python manage.py runserver
```

### CORS errors
- Ensure `CORS_ALLOWED_ORIGINS` includes `http://localhost:3000`
- Restart the backend server

### API key errors
- Verify your OpenRouter API key in `.env`
- Check you have sufficient credits on OpenRouter

### Frontend can't connect
- Ensure backend is running on `http://localhost:8000`
- Check browser console for error messages

## Development Notes

- The chatbot uses the free `google/gemma-3-4b-it:free` model from OpenRouter
- Messages are stored in SQLite (perfect for development)
- CORS is configured for local development only
- All conversations are persisted in the database

## License

This project is open source and available for educational purposes.
