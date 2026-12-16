"""Data for the course details page."""

from queries import corequisites, course_instructors, prerequisites, run


def get_course_page(code: str):
    """Return everything the page needs for one course, or None if not found."""
    rows = run(
        "SELECT code, title, type, credits, semester "
        "FROM courses WHERE code = :c",
        c=code,
    )
    if not rows:
        return None

    requirements = prerequisites(code)

    return {
        **rows[0],
        "instructors": [row["name"] for row in course_instructors(code)],
        "prerequisites": requirements["prerequisites"],
        "required_by": requirements["required_by"],
        "corequisites": corequisites(code),
    }
