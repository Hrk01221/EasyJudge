from pydantic import BaseModel, ConfigDict


class UserStatisticsOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    rating: int
    max_rating: int
    best_rank: int | None
    contests_participated: int
    easy_solved : int
    medium_solved : int
    hard_solved : int
    problems_solved: int
    total_submissions: int
    current_streak: int
    max_streak: int


class UserStatisticsResponse(BaseModel):
    status: str
    data: UserStatisticsOut