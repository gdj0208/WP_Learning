
from flask_wtf import FlaskForm
from wtforms import PasswordField, StringField, SubmitField
from wtforms.validators import DataRequired, Email, Length

class SignUpForm(FlaskForm):
    username = StringField(
        label="사용자명",
        validators=[
            DataRequired("사용자명은 필수입니다."),
            Length(min=1, max=30, message="30자 이내로 입력해주세요!"),
        ]
    )

    email = StringField(
        label="메일 주소",
        validators=[
            DataRequired("메일 주소는 필수입니다!"),
            Email(message="올바른 형식의 메일을 작성해주세요!"),
        ]
    )

    password = PasswordField(
        label="비밀번호",
        validators=[DataRequired("비밀번호는 필수입니다!")]
    )

    submit = SubmitField("신규 등록")


class LoginForm(FlaskForm) :
    email = StringField(
        label="메일주소",
        validators=[
            DataRequired("이메일 주소는 필수입니다."),
            Email("이메일 주소의 형식이 올바르지 않습니다.")
        ]
    )

    password = PasswordField(
        label="비밀번호",
        validators=[
            DataRequired("비밀번호는 필수입니다.")
        ]
    )

    submit = SubmitField("로그인")