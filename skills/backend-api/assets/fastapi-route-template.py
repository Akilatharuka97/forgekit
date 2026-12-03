"""ForgeKit FastAPI router template: validation, auth dependency, object-level checks."""
from datetime import datetime, timezone
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, Field

router = APIRouter(prefix="/v1/posts", tags=["posts"])


# ---- Schemas ----
class PostCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    body: str = Field(min_length=1)
    published: bool = False


class PostOut(BaseModel):
    id: int
    title: str
    body: str
    published: bool
    author_id: int
    created_at: datetime


class User(BaseModel):
    id: int


# ---- Dependencies ----
async def get_current_user() -> User:
    """Replace with real token/session verification."""
    raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Not authenticated")


CurrentUser = Annotated[User, Depends(get_current_user)]


# ---- Routes ----
@router.post("", response_model=PostOut, status_code=status.HTTP_201_CREATED)
async def create_post(payload: PostCreate, user: CurrentUser) -> PostOut:
    # post = await posts_service.create(db, author_id=user.id, data=payload)
    return PostOut(id=1, author_id=user.id, created_at=datetime.now(timezone.utc), **payload.model_dump())


@router.get("", response_model=list[PostOut])
async def list_posts(
    user: CurrentUser,
    page: Annotated[int, Query(ge=1)] = 1,
    limit: Annotated[int, Query(ge=1, le=100)] = 20,
) -> list[PostOut]:
    return []  # await posts_service.list_for_user(db, user.id, page, limit)


@router.get("/{post_id}", response_model=PostOut)
async def get_post(post_id: int, user: CurrentUser) -> PostOut:
    post: PostOut | None = None  # await posts_service.get(db, post_id)
    if post is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Post not found")
    if post.author_id != user.id:  # object-level authorization
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Not your post")
    return post
