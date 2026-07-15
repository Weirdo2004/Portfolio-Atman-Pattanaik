# Atman Pattanaik - Interactive AI Portfolio

Welcome to my personal portfolio repository! This project goes beyond a standard static website by integrating an **AI-powered Digital Twin** — a sophisticated conversational agent built with a Retrieval-Augmented Generation (RAG) architecture. This allows visitors to chat directly with "me" and ask questions about my projects, skills, and background.

## 🚀 Tech Stack

### Frontend
- **Framework:** [Next.js](https://nextjs.org/) (React)
- **Styling:** Tailwind CSS / Modern UI components
- **Features:** Responsive design, interactive chat interface, and dynamic project showcases.

### Backend (AI & RAG Service)
- **API Framework:** FastAPI (Python)
- **Embeddings:** `BAAI/bge-small-en-v1.5` via `sentence-transformers`
- **Vector Search:** Custom NumPy-based cosine similarity matrix
- **LLM Engine:** Google Gemini (`gemini-2.5-flash`)

---

## 🧠 AI Digital Twin & RAG Pipeline Flow

To ensure the AI responds accurately and sounds like me, the chatbot relies on a custom RAG (Retrieval-Augmented Generation) pipeline instead of raw LLM hallucination. 

Here is how the pipeline flows from a user's question to the final response:

### 1. Document Ingestion & Indexing (Offline)
- My personal knowledge base (resume, about-me docs, project specs) is chunked into logical sections.
- Each chunk is embedded into a dense vector space using the `bge-small-en-v1.5` model.
- These embeddings are stored locally as a serialized matrix index for fast runtime retrieval.

### 2. Semantic Search (Retrieval)
- When a user asks a question in the frontend, the text is sent to the `/chat` endpoint.
- The query is embedded using the same vector model.
- A **Cosine Similarity** operation is performed between the query vector and the knowledge base matrix.
- The top-k most relevant chunks are extracted. A strictly tuned similarity threshold filters out irrelevant matches to prevent "hallucination by injection".

### 3. Prompt Augmentation & Generation
- The retrieved chunks are formatted into a context block.
- The context, along with a strict System Prompt (instructing the AI to speak in first-person as "Atman" and match a specific emotional tone), is sent to the **Gemini 2.5 Flash** LLM.
- The LLM synthesizes an accurate, concise answer restricted *only* to the provided context.

### 4. Graceful Degradation & Fallbacks
- If a user asks a completely off-topic question, the semantic search yields zero context chunks, prompting the LLM to gently nudge the user back to relevant topics.
- In the event of API rate limits or network failures, the service catches the exception and returns a pre-configured, graceful "brain freeze" message instead of failing or dumping raw backend data.

---

## 💻 Running the Project Locally

### Frontend Setup
```bash
npm install
npm run dev
```
Navigate to `http://localhost:3000` to view the UI.

### Backend (RAG API) Setup
The backend is located in the `rag-service` directory.
```bash
cd rag-service
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt

# Start the FastAPI server
uvicorn app.main:app --reload
```
The API will be available at `http://localhost:8000`.

---
*Note: This repository contains the unified source code for both the user-facing web client and the underlying AI microservices powering the chatbot.*
