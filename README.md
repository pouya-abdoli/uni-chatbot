# Uni Chatbot

A Persian-language academic assistant for Computer Engineering students at Islamic Azad University, Urmia Branch. The project combines an AI-powered chat assistant with curriculum browsing and a visual course prerequisite/co-requisite explorer.

> **Development status:** This project is currently under active development. Features, interfaces, APIs, and setup instructions may change. It is not yet a production-ready release.

## Features

- **AI course assistant:** Ask questions in Persian about courses, credits, semesters, descriptions, instructors, prerequisites, and co-requisites.
- **Tool-assisted answers:** The assistant uses database-backed tools to retrieve course and instructor information rather than relying only on model knowledge.
- **Curriculum chart:** Browse courses by semester, including course type, credits, prerequisites, and co-requisites.
- **Interactive prerequisite graph:** Explore course relationships in an interactive 3D graph and select courses to inspect their requirements.
- **Streaming responses:** Chat responses are streamed from the FastAPI backend to the frontend.
- **Persian RTL interface:** The frontend is designed for Persian-speaking students and uses a right-to-left layout.

## Tech stack

### Frontend
- React 19
- Vite
- React Router
- Tailwind CSS
- shadcn/ui components
- assistant-ui
- Axios
- react-force-graph-3d and Three.js

### Backend
- Python
- FastAPI
- SQLAlchemy
- SQLite by default (or another SQLAlchemy-supported database through `DB_URL`)
- LangChain agents and tools
- OpenAI-compatible chat API through `langchain-openai`
- Pandas and OpenPyXL for importing curriculum data from Excel

## Project structure

```text
uni-chatbot/
├── backend/
│   ├── data/
│   │   └── curriculum.xlsx
│   ├── agent.py
│   ├── course_graph.py
│   ├── main.py
│   ├── models.py
│   ├── prompts.py
│   ├── queries.py
│   └── seed.py
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   └── ...
    ├── package.json
    └── vite.config.js
```

## Getting started

### Prerequisites

- Python 3.10 or newer
- Node.js and npm
- An API key for the chat provider configured in the backend

### 1. Clone the repository

```bash
git clone https://github.com/pouya-abdoli/uni-chatbot.git
cd uni-chatbot
```

### 2. Configure the backend

Open a terminal in the project directory and move into the backend:

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

**Windows (PowerShell):**
```powershell
.venv\Scripts\Activate.ps1
```

**macOS / Linux:**
```bash
source .venv/bin/activate
```

Install the backend packages:

```bash
pip install fastapi uvicorn sqlalchemy pandas openpyxl python-dotenv langchain langchain-core langchain-openai
```

Create a `.env` file inside the `backend/` directory:

```env
GAPGPT_API_KEY=your_api_key_here

# Optional: defaults to a local SQLite database at backend/uni.db
# DB_URL=sqlite:///./uni.db
```

The current agent configuration uses the GapGPT-compatible API endpoint and the `GAPGPT_API_KEY` environment variable. If you change the model provider in `backend/agent.py`, update the corresponding environment variable and configuration as well.

### 3. Initialize the database

The repository includes `backend/data/curriculum.xlsx`. The seeding script expects these worksheet names:

- `courses`
- `instructors`
- `course_instructors`
- `course_requirements`

Run the script from the `backend/` directory:

```bash
python seed.py
```

**Warning:** `seed.py` drops and recreates the database tables before importing the spreadsheet. Running it again will erase the existing database contents and rebuild them from the workbook.

### 4. Start the backend

Still inside `backend/`, run:

```bash
uvicorn main:app --reload
```

The API will be available at:

- API base: `http://localhost:8000`
- Interactive API documentation: `http://localhost:8000/docs`

### 5. Configure and start the frontend

Open a second terminal and move into the frontend:

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/`:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`).

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/chat` | Streams an AI assistant response. |
| `GET` | `/courses?semester={number}` | Returns curriculum courses for a semester. |
| `GET` | `/course-graph` | Returns course nodes and prerequisite/co-requisite relationships for the graph. |

The chat endpoint accepts a JSON body with a `message` and an optional `history` array:

```json
{
  "message": "پیش‌نیاز ریاضیات مهندسی چیست؟",
  "history": []
}
```

## Configuration notes

- The backend currently allows browser requests from `http://localhost:5173` through its CORS configuration. If your frontend runs on another origin, update `allow_origins` in `backend/main.py`.
- `DB_URL` is optional. When it is not set, SQLAlchemy uses the local SQLite database `backend/uni.db` (when commands are run from the backend directory).
- The frontend reads its API base URL from `VITE_API_BASE_URL`. Set this variable before starting or building the frontend.
- Do not commit real API keys or other secrets. Keep them in local `.env` files.

## Current limitations

This repository is still evolving. In particular, configuration, dependency management, data validation, error handling, and deployment workflows may need further work before a stable public release. The curriculum data is specific to the intended Computer Engineering program and should be checked against the university's latest official curriculum before relying on it for academic decisions.

## Contributing

Contributions and suggestions are welcome. Since the project is under development, check the current implementation and discuss larger changes before building on top of it.

## License

No license has been specified yet. Unless a license is added to this repository, the code is not explicitly released under an open-source license.
