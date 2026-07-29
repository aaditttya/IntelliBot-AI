# IntelliBot AI

IntelliBot AI is a full-stack, locally powered AI assistant that combines Large Language Models with Retrieval-Augmented Generation, secure authentication, persistent conversations, and a modern chat interface.

The application uses Ollama to run AI models locally, FastAPI for backend APIs, React for the frontend, SQLite for application data, and ChromaDB for vector-based document retrieval.

---

## Project Overview

Most basic chatbot applications generate responses only from a language model's existing knowledge.

IntelliBot AI extends this capability by allowing the system to retrieve relevant information from indexed documents and use that context while generating responses.

The platform includes:

- Secure user registration and login
- JWT-based authentication
- AI-powered conversations
- Persistent chat history
- Conversation management
- Retrieval-Augmented Generation
- Document processing and chunking
- Semantic vector search
- Local LLM integration through Ollama
- Markdown-formatted AI responses
- Protected frontend routes

---

## Key Features

### AI Chat Assistant

Users can communicate with an AI assistant powered by a locally running Ollama language model.

### Retrieval-Augmented Generation

The RAG pipeline retrieves relevant document chunks from ChromaDB and provides them as additional context to the language model.

### Secure Authentication

The application implements:

- User registration
- User login
- Password hashing
- JWT access tokens
- Protected backend endpoints
- Protected frontend routes

### Conversation Management

Authenticated users can:

- Create conversations
- View conversation history
- Open an existing conversation
- Update conversation titles
- Delete conversations
- Send and store messages

### Persistent Memory

Messages are stored in the database, allowing users to continue previous conversations.

### Markdown Rendering

AI responses support:

- Headings
- Ordered and unordered lists
- Tables
- Inline code
- Code blocks
- Links
- Bold and italic text

---

## Technology Stack

### Frontend

- React
- Vite
- JavaScript
- React Router
- Axios
- React Markdown
- Remark GFM
- CSS

### Backend

- Python
- FastAPI
- Uvicorn
- SQLAlchemy
- Pydantic
- SQLite
- Passlib
- JWT Authentication

### Artificial Intelligence

- Ollama
- Llama 3.2
- EmbeddingGemma
- Retrieval-Augmented Generation
- Semantic Search
- Text Embeddings

### Vector Database

- ChromaDB

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Swagger UI
- PowerShell

---

## System Architecture

```text
React Frontend
      |
      | HTTP / REST API
      v
FastAPI Backend
      |
      |-- Authentication Service
      |-- Conversation Service
      |-- Message Service
      |-- AI Service
      |-- RAG Service
      |
      |----------------------|
      |                      |
      v                      v
SQLite Database       ChromaDB Vector Store
                             |
                             v
                       Ollama Models
                  Llama 3.2 + EmbeddingGemma

## RAG Workflow

The Retrieval-Augmented Generation (RAG) pipeline enhances response quality by retrieving relevant information from indexed documents before generating an answer.

```text
Document
   |
   v
Document Loader
   |
   v
Text Splitter
   |
   v
Embedding Generation
   |
   v
ChromaDB Vector Storage
   |
   v
Semantic Retrieval
   |
   v
Retrieved Context + User Query
   |
   v
Ollama Language Model
   |
   v
Context-Aware AI Response
```

### Workflow Explanation

1. Document Loader
2. Text Splitter
3. Embedding Generation
4. ChromaDB Vector Storage
5. Semantic Retrieval
6. Context + User Query
7. Ollama LLM
8. Context-Aware Response

## Project Structure

```text
IntelliBot-AI/
│
├── backend/
│   ├── app/
│   │   ├── ai/
│   │   ├── api/
│   │   ├── database/
│   │   ├── rag/
│   │   ├── schemas/
│   │   ├── security/
│   │   ├── services/
│   │   ├── utils/
│   │   └── main.py
│   │
│   ├── config.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── README.md
└── requirements.txt
```

## Installation

### Clone Repository

```bash
git clone https://github.com/aaditttya/IntelliBot-AI.git
```

### Backend

```bash
cd backend

python -m venv .venv

.venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

## AI Models

Required Ollama models:

```bash
ollama pull llama3.2:3b

ollama pull embeddinggemma
```

## API Modules

- Authentication API
- Conversation API
- Message API
- RAG API
- Health API

## Database Design

User
   │
   ▼
Conversation
   │
   ▼
Messages

## Security

- JWT Authentication
- Password Hashing
- Protected Routes
- User Authorization
- Environment Variables

## Current Features

- User Authentication
- AI Chat
- RAG
- ChromaDB
- Ollama
- Markdown Rendering
- Conversation Memory
- Persistent Chat History

## Future Enhancements

- Streaming Responses
- Code Highlighting
- Typing Animation
- PDF Upload
- Voice Assistant
- Docker Deployment
- Cloud Deployment

## Author

**Aditya Gupta**

GitHub:
https://github.com/aaditttya

LinkedIn:
https://www.linkedin.com/in/aditya-gupta-841b35266/