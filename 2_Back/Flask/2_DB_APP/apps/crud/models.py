
from datetime import datetime

from apps.app import db
from werkzeug.security import generate_password_hash

# db.Model을 상속한 user클래스
class User(db.Model) :
    __tablename__ = "users"
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String, index=True)
    email = db.Column(db.String, unique=True, index=True)
    password_hash = db.Column(db.String)
    created_at = db.Column(db.DateTime, default=datetime.now)
    updated_at = db.Column(db.DateTime, default=datetime.now, onupdate=datetime.now)

# 비밀번호 설정용 프로퍼티
@property
def password(self):
    raise AttributeError("읽어들일 수 없음")

# pw 설정을 위해 해시화한 비번 설정
@password.setter
def password(self, password) :
    self.password_hash = generate_password_hash(password)