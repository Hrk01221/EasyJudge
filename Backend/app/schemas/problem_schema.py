from pydantic import BaseModel, ConfigDict


class TagOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    name: str
    slug: str


class ProblemListOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    slug: str
    title: str
    difficulty: str
    tags: list[TagOut]


class ProblemListResponse(BaseModel):
    status: str
    data: list[ProblemListOut]