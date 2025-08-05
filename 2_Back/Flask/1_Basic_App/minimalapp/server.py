from flask import Flask, jsonify, request, render_template, url_for, redirect, flash
from email_validator import validate_email, EmailNotValidError
from flask_debugtoolbar import DebugToolbarExtension
from flask_mail import Mail, Message
import random
import logging
import os

# 중요!!! -> React와의 통신에 필요
from flask_cors import CORS


# [ 기타 함수 ] ======================================

# 이메일 관련 설정 함수
def setMail(app) :
    app.config["MAIL_SERVER"] = os.environ.get("MAIL_SERVER")
    app.config["MAIL_PORT"] = os.environ.get("MAIL_PORT")
    app.config["MAIL_USE_TLS"] = os.environ.get("MAIL_USE_TLS")
    app.config["MAIL_USERNAME"] = os.environ.get("MAIL_USERNAME")
    app.config["MAIL_PASSWORD"] = os.environ.get("MAIL_PASSWORD")
    app.config["MAIL_DEFAULT_SENDER"] = os.environ.get("MAIL_DEFAULT_SENDER")

# 이메일 송신 함수
def send_email(to, subject,template, **kwargs) :
    msg = Message(subject,recipients=[to])
    msg.body = render_template(template + ".txt", **kwargs)
    msg.html = render_template(template + ".html", **kwargs)
    mail.send(msg)


app = Flask(__name__)                               # Flask 클래스의 인스턴스화
# CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}})
app.config["SECRET_KEY"] = "183dsaf74193asdg452"    # 세션 정보 보안을 위해 비밀키 설정
app.logger.setLevel(logging.DEBUG)
app.config["DEBUG_TB_INTERCEPT_REDIRECTS"] = False  # 리다이렉트를 중단하지 않도록 하는 config 설정
setMail(app)
toolbar = DebugToolbarExtension(app)

mail = Mail(app)


# [ 기본 ] ===========================================================
# 경로 실행할 함수를 매핑
@app.route("/")
def index():
    return "Hello flask"

@app.route("/hello")
def hello():
    return "hello world!!!"


# [ 엔드포인트 : API에 접근하기 위한 URI ] =================================
'''
@app.route("/rule", methods=["GET, POST"], endpoint="endpoint-name")

# 다음과 같은 방법으로도 http 메소드 명을 지정할 수도 있다.
@app.get("/rule")
@app.post("/rule")
'''
@ app.route("/ep", methods=["GET"], endpoint="hello-endpoint")
def hello_endpoint():
    return "hello endpoint!"

# [ Rule에 변수 지정하기 ] ==============================================
@app.route("/var/<name>", methods = ["GET", "POST"], endpoint= "var-endpoint")
def hello_var(name) :
    return f"hello, {name}"


#  [ 템플릿 엔진 이용하기 ] ================================================
'''
템플릿 엔진 : 뎀플릿이라는 모형과 데이터를 합성하여 성과 문서를 출력하는 소프트웨어
- Flask는 기본적으로 jinja2 템플릿 엔진을 사용
- html을 렌더링하려면 render_template 함수를 이용

templates/idext.html 참조

jinja2 사용법
1. 변수값 출력 : {{ }}
    ex : <h1> Name : {{ name }} </h1>

2. 조건식 if문의 사용법 : {% %}
    ex : {% if name %}
         <h1> Name : {{ name }} </h1>
         {% else %}
         <h1> Name </h1>
         {% end if %}

3. 반복 for문 사용
    ex : <ul>
            {% for user in users %}
                <li> <a href="{{ user.url }}> {{ user.username }} </li>
            {% endfor %}
         </ul>
'''
# show_name 엔드포인트 작성
@app.route("/name/<name>", methods = ["GET", "POST"], endpoint= "name-endpoint")
def show_name(name):
    # 변수를 템플릿 엔진에게 건네기
    return render_template("index.html", name=name)


#  [ url_for를 사용한 URL 생성기 ] ================================================
'''
엔드포인트에서 url을 이용하기 -> url_for 사용
from flask import url_for

with app.test_request_context() :
    print(url_for("index"))
    print(url_for("hello-endpoint", name="word"))
    print(url_for("show_name", name="AK"))
'''

# [ 실습 : 문의 폼 만들기 ] ======================================================

@app.route("/contact")
def contact() :
    return render_template("contact.html")

@app.route("/contact/complete", methods=["GET", "POST"])
def contact_complete() :
    if request.method == "POST" :

        # 폼을 활용하여 값들을 취득
        username = request.form["username"]
        email = request.form["email"]
        description = request.form["description"]

        # 폼들의 값이 맞는지 확인
        is_valid = True

        if not username :
            flash("사용자명은 필수입니다.")
            is_valid = False
        
        if not email :
            flash("메일 주소는 필수입니다.")
            is_valid = False
        
        try : 
            validate_email(email)
        except EmailNotValidError :
            flash("메일 주소가 유요한 형식이 아닙니다.")
            is_valid = False
        
        if not description :
            flash("문의 내용을 작성해주시길 바랍니다.")
            is_valid = False
        
        if not is_valid : 
            return redirect(url_for("contact"))

        # 이메일을 보낸다
        send_email(
            email,
            "문의 감사드립니다.",
            "contact_mail",
            username=username,
            description=description,
        )


        # POST로 받은 경우 contact 엔드포인트로 리다이렉트
        flash("문의에 감사드립니다.")
        print("check")
        return redirect(url_for("contact_complete"))

    # GET으로 받은 경우 문의 완료 화면 반환
    return render_template("contact_complete.html")



if __name__ == '__main__':
    app.run(debug=True)