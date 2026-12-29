"""add updated_at to user_profiles

Revision ID: 375031121bd6
Revises: 37b6db15a5fb
Create Date: 2026-12-29 15:51:15.798886

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '375031121bd6'
down_revision: Union[str, Sequence[str], None] = '37b6db15a5fb'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
