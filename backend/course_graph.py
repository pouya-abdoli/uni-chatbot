from sqlalchemy import text
from models import SessionLocal


def get_course_graph():
    """Return every course and its prerequisite/co-requisite edges for the 3D graph.

    Prerequisite edges point from the required course to the course that needs it.
    Co-requisite edges are represented once; the frontend displays them as an
    undirected relationship.
    """
    with SessionLocal() as db:
        course_rows = db.execute(
            text(
                """
                SELECT code, title, type, credits, semester, description
                FROM courses
                ORDER BY semester, id
                """
            )
        ).mappings().all()

        requirement_rows = db.execute(
            text(
                """
                SELECT
                    course.code AS course_code,
                    related.code AS related_course_code,
                    requirements.type AS requirement_type
                FROM course_requirements AS requirements
                JOIN courses AS course
                    ON course.id = requirements.course_id
                JOIN courses AS related
                    ON related.id = requirements.related_course_id
                WHERE requirements.type IN ('prereq', 'coreq')
                ORDER BY requirements.id
                """
            )
        ).mappings().all()

    nodes = [
        {
            "id": row["code"],
            "code": row["code"],
            "title": row["title"],
            "type": row["type"],
            "credits": row["credits"],
            "semester": row["semester"],
            "description": row["description"],
        }
        for row in course_rows
    ]

    links = []
    for row in requirement_rows:
        if row["requirement_type"] == "prereq":
            # A prerequisite must point toward the course that depends on it.
            links.append(
                {
                    "source": row["related_course_code"],
                    "target": row["course_code"],
                    "type": "prereq",
                }
            )
        elif row["requirement_type"] == "coreq":
            # Co-requisites are mutual, so the frontend draws this without an arrow.
            links.append(
                {
                    "source": row["course_code"],
                    "target": row["related_course_code"],
                    "type": "coreq",
                }
            )

    return {"nodes": nodes, "links": links}
