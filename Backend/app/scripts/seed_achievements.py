import sys

from sqlalchemy.dialects.postgresql import insert

from app.db.session import LocalSession
from app.models.user import User
from app.models.achievement import Achievement
from app.models.user_achievement import UserAchievement
from app.db import base  # noqa: F401  (loads every model)

# (code, name, description, icon, category, metric, requirement)
FIELDS = ("code", "name", "description", "icon", "category", "metric", "requirement")
ACHIEVEMENTS = [
    ("first_solve", "First Blood", "Solve your first problem", "target", "solving", "problems_solved", 1),
    ("solve_50", "Half Century", "Solve 50 problems", "trophy", "solving", "problems_solved", 50),
    ("streak_7", "On Fire", "Keep a 7-day streak", "flame", "streak", "max_streak", 7),
]


def seed(user_id: int):
    with LocalSession() as db:
        if db.get(User, user_id) is None:
            sys.exit(f"User {user_id} not found")

        rows = [dict(zip(FIELDS, a)) for a in ACHIEVEMENTS]
        db.execute(insert(Achievement).values(rows).on_conflict_do_nothing(index_elements=["code"]))

        codes = [r["code"] for r in rows]
        ids = db.query(Achievement.id).filter(Achievement.code.in_(codes)).all()
        db.execute(
            insert(UserAchievement)
            .values([{"user_id": user_id, "achievement_id": i} for (i,) in ids])
            .on_conflict_do_nothing(constraint="unique_user_achievement")
        )
        db.commit()


if __name__ == "__main__":
    seed(int(sys.argv[1]))