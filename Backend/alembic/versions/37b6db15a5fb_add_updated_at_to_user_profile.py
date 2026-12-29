"""add updated_at to user profile

Revision ID: 37b6db15a5fb
Revises: a37421932db1
Create Date: 2026-12-29 15:45:25.448103

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '37b6db15a5fb'
down_revision: Union[str, Sequence[str], None] = 'a37421932db1'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
