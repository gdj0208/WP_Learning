
from datetime import datetime

from apps.app import db, login_manager
from flask_login import UserMixin   # 로그인 관련 기능  
from werkzeug.security import generate_password_hash, check_password_hash

# db.Model을 상속한 user클래스
class User(db.Model, UserMixin) :
    __tablename__ = "users"
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String, index=True)
    email = db.Column(db.String, unique=True, index=True)
    password_hash = db.Column(db.String)
    created_at = db.Column(db.DateTime, default=datetime.now)
    updated_at = db.Column(db.DateTime, default=datetime.now, onupdate=datetime.now)

    # UserImage와 양방향 릴레이션
    user_images = db.relationship("UserImage", backref="user")

    # 비밀번호 설정용 프로퍼티
    @property
    def password(self):
        raise AttributeError("읽어들일 수 없음")

    # pw 설정을 위해 해시화한 비번 설정
    @password.setter
    def password(self, password) :
        self.password_hash = generate_password_hash(password)

    # 비밀번호 체크
    def verify_password(self, password) :
        return check_password_hash(self.password_hash, password)

    # 이메일주소 중복 체크
    def is_duplicate_email(self) :
        return User.query.filter_by(email=self.email).first() is not None

    @login_manager.user_loader
    def load_user(user_id) :
        return User.query.get(user_id)

    def __repr__(self):
        return f"<User id={self.id} username={self.username}>"