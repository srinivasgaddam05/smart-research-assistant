# 📚 Smart Research Assistant

> **AI-powered assistant to read, understand, and answer questions from PDFs with citations**  
> Built for **HackWithHyderabad | Microsoft Workshop**  

---

## 🌟 Overview
Long PDFs are painful to read. Important insights are buried across hundreds of pages.  
**Smart Research Assistant** makes this simple:
- 📂 Upload any PDF
- 💬 Ask questions in natural language
- 📖 Get instant answers **with page-level citations**
- 🧠 Reliable dual setup → **OpenAI GPT (primary)** + **HuggingFace fallback**

This project combines a **modern UI**, **semantic search**, and **LLM reasoning** to let you *chat with your documents*.

---

## 🏗️ Architecture

📂 PDF Upload  
⬇️  
🛠️ Backend (FastAPI)  
⬇️  
🔎 FAISS Vector DB + Sentence Transformers  
⬇️  
🤖 LLMs (OpenAI GPT / HuggingFace fallback)  
⬇️  
💬 Frontend (React + Tailwind)

---

## ⚙️ Tech Stack
- 🖥️ **Frontend** → React, Vite, TailwindCSS  
- ⚙️ **Backend** → FastAPI (Python)  
- 📂 **Vector Search** → FAISS + Sentence Transformers  
- 🤖 **LLMs** → OpenAI GPT-3.5 + HuggingFace (Flan-T5, Mistral)  
- 🗄️ **Storage** → Local file system for uploads  

---

## 🚀 Getting Started

### 🔧 Prerequisites
- Python 3.11+  
- Node.js 18+ & npm  
- OpenAI API key (or use HuggingFace fallback)  

---

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/srinivasgaddam05/smart-research-assistant.git
cd smart-research-assistant
**###2️⃣ Setup Backend**
cd backend
python -m venv venv
venv\Scripts\activate   # (Windows)
pip install -r ../requirements.txt

**Create a .env file inside backend/:**
OPENAI_API_KEY=your_openai_api_key_here
Run backend:
python -m uvicorn main:app --reload
Backend runs at 👉 http://127.0.0.1:8000
**3️⃣ Setup Frontend**
cd frontend/vite-project
npm install
npm run dev
Frontend runs at 👉 http://localhost:5173

**4️⃣ Usage**

Open http://localhost:5173 in your browser

Upload a PDF (research paper, problem statement, etc.)

Ask questions like:

"What is this document about?"

"List the problem domains from this hackathon."

"Summarize the key points from page 5."

Get AI answers with page references

**✨ Features**

📂 Upload PDFs → Supports large documents

🔎 Semantic Search → Understands meaning, not just keywords

💬 Chat UI → Ask follow-up questions naturally

📖 Citations → Answers reference the original pages

🧠 Dual LLM Setup → Works with or without OpenAI

🎨 Modern UI → Built with React + Tailwind

**💡 Future Enhancements**

📚 Multi-PDF cross-document Q&A

🗣️ Voice-based interactions

📊 Analytics dashboard

☁️ Cloud deployment (Azure/AWS)

**🛠️ Challenges Faced**

OpenAI quota & billing issues

Handling large PDFs efficiently

Designing advanced chunking & retrieval

Building modern UI under time pressure

**👥 Author:**

Srinivas Gaddam – AI/ML & Backend
