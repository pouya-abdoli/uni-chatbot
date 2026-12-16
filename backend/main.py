from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fastapi.responses import StreamingResponse

from agent import ask
from queries import curriculum_courses
from course_graph import get_course_graph
from course_page import get_course_page


app = FastAPI()

# Allow the Vite dev server (frontend) to call this API from the browser.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    """Request body for /chat."""

    message: str  # the user's new message
    history: list[dict] = []  # prior messages: [{"role": ..., "content": ...}, ...]


@app.post("/chat")
def chat(req: ChatRequest):
    """Stream the AI reply to the client chunk by chunk (plain text)."""

    # StreamingResponse forwards each piece to the client immediately
    return StreamingResponse(
        ask(req.message, req.history),
        media_type="text/plain; charset=utf-8",
    )


@app.get("/courses")
def get_courses(semester: int):
    return curriculum_courses(semester)


@app.get("/course-graph")
def get_course_graph_data():
    """Return all course nodes and their prerequisite/co-requisite relationships."""
    return get_course_graph()


@app.get("/courses/{code}")
def get_course(code: str):
    """Return the details of one course."""
    course = get_course_page(code)
    if course is None:
        raise HTTPException(status_code=404, detail="Course not found")
    return course
