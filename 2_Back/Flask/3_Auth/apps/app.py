
from apps.myConfig import myConfig
from pathlib import Path
from flask import Flask
from flask_migrate import Migrate
from flask_sqlalchemy import SQLAlchemy
from flask_wtf.csrf import CSRFProtect
from flask_login import LoginManager


db = SQLAlchemy()
csrf = CSRFProtect()

# 로그인 매니저
login_manager = LoginManager()
# login_view에 미로그인시 리다이렉트 엔드포인트 지정
login_manager.login_view = "auth.signup"
login_manager.login_message = ""


def create_app(config_key) :
    app = Flask(__name__)
    print("앱 시작")

    # 로그인 매니저와 앱 연계
    login_manager.init_app(app)

    from apps.crud import views as crud_views

    # 앱 config 설정
    app.config.from_object(myConfig[config_key])
    
    csrf.init_app(app)
    db.init_app(app)    # SQLAlchemy와 연계
    Migrate(app, db)    
    # Migrate와 연계
    app.register_blueprint(crud_views.crud, url_prefix = "/crud")


    # auth 패키지로부터 views를 import
    from apps.auth import views as auth_view    
    # register_blueprint를 사용해 views의 auth를 앱에 등록
    app.register_blueprint(auth_view.auth, url_prefix="/auth")


    return app
