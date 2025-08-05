
from apps.myConfig import myConfig
from pathlib import Path
from flask import Flask, render_template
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

    # 앱 config 설정
    app.config.from_object(myConfig[config_key])
    
    csrf.init_app(app)
    db.init_app(app)    # SQLAlchemy와 연계
    Migrate(app, db)    

    @app.route("/")
    def main_page() :
        return render_template("index.html")

    


    from apps.crud import views as crud_views
    # Migrate와 연계
    app.register_blueprint(crud_views.crud, url_prefix = "/crud")


    # auth 패키지로부터 views를 import
    from apps.auth import views as auth_view    
    # register_blueprint를 사용해 views의 auth를 앱에 등록
    app.register_blueprint(auth_view.auth, url_prefix="/auth")


    # detector 패키지로부터 views를 import
    from apps.detector import views as dt_views
    app.register_blueprint(dt_views.dt, url_prefix="/detector")

    app.register_error_handler(404, page_not_found)
    app.register_error_handler(500, internal_server_error)

    return app

def page_not_found(e):
    return render_template("404.html"), 404

def internal_server_error(e):
    return render_template("500.html"), 500
