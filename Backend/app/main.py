from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.db.base_class import Base
from app.db.session import engine
from app.api.v1.router import api_router

Base.metadata.create_all(bind=engine)

app = FastAPI()
app.include_router(api_router,prefix=settings.API_V1_STR)

origins = [settings.FRONTEND_API]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins, # allow frontend
    allow_credentials= True,
    allow_methods=["*"], # allow everything for get , put , post , delete
    allow_headers= ["*"]
)


@app.get("/")
def home():
    return {
        "message" : f"Server running on port {settings.PORT}"
    }


# # admin part that shows everything remove before deployed
# from sqladmin import Admin, ModelView
# from app.models.user_models.user import User
# from app.models.user_models.user_profile import UserProfile

# class UserAdmin(ModelView, model=User):
#     column_list = [User.id, User.username, User.email]
#     column_details_exclude_list = [User.hashed_password]
#     form_excluded_columns = [User.hashed_password]
#     can_create = False   # users should come through registration

# class UserProfileAdmin(ModelView, model=UserProfile):
#     name = "User Profile"
#     name_plural = "User Profiles"
#     column_list = "__all__"

# admin = Admin(app, engine)
# admin.add_view(UserAdmin)
# admin.add_view(UserProfileAdmin)   # this line makes it appear

# alembic revision --autogenerate -m "add updated_at to user profile"
# alembic upgrade head