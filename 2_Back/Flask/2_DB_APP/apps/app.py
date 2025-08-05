
from apps.myConfig import myConfig
from pathlib import Path
from flask import Flask
from flask_migrate import Migrate
from flask_sqlalchemy import SQLAlchemy
from flask_wtf.csrf import CSRFProtect


db = SQLAlchemy()
csrf = CSRFProtect()

def create_app(config_key) :
    app = Flask(__name__)
    print("앱 시작")

    from apps.crud import views as crud_views

    # 앱 config 설정
    app.config.from_object(myConfig[config_key])
    
    csrf.init_app(app)
    db.init_app(app)    # SQLAlchemy와 연계
    Migrate(app, db)    # Migrate와 연계
    app.register_blueprint(crud_views.crud, url_prefix = "/crud")

    return app

'''
== [ Blueprint ] =========================================================
- 앱을 분리하기 위한 flask의 기능
- url 프리픽스 및 서브도메인 지정
- blueprint 단위로 템플릿을 나눔
- blueprint 단위로 정적 파일을 나눔

== [ blueprint 객체 생성 예 ] ================================================
sample = Blueprint(
    name = __name__,                # 앱 이름 (엔드포인트명 앞에 추가됨)
    import_name = "sample",         # 앱 패키지 이름
    static_folder = "static",       # 앱의 정적 파일용 폴더
    template_folder = "templates",  # 템플릿 파일용 디렉토리
    url_prefix="/url",              # url 맨 앞 
    subdomain = "example",           # 서브도메인
)

== [ blueprint 객체 등록 예 ] ================================================
app.register_blueprint(blueprint=sample, url_prefix = "/crud", subdomain="example")


apps
- sample (Blueprint)
    - __init_.py

    - static
        - style.css
        
    - templates (템플릿 디렉토리)
        - sample (템플릿과 html 파일의 사이에 앱 이름의 디렉토리를 끼워 flask가 경로를 명확하게 한다)
            - index.html
            - lalala.html
            ...

'''

