"""add problem id sequence

Revision ID: 812b80945d0c
Revises: 0691dd72f6dc
Create Date: 2026-12-31 14:11:40.243654

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '812b80945d0c'
down_revision: Union[str, Sequence[str], None] = '0691dd72f6dc'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("CREATE SEQUENCE problem_code_seq START 101")
    op.execute(
        "ALTER TABLE problems ALTER COLUMN id "
        "SET DEFAULT concat('EJ-', nextval('problem_code_seq'))"
    )
    pass


def downgrade() -> None:
    op.execute("ALTER TABLE problems ALTER COLUMN id DROP DEFAULT")
    op.execute("DROP SEQUENCE problem_code_seq")
    pass
