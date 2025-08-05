
from flask_wtf import FlaskForm
from wtforms import PasswordField, StringField, SubmitField
from wtforms.validators import DataRequired, Email, Length

class UserForm(FlaskForm) :
    
    username = StringField(
        label="사용자명",
        validators=[
            DataRequired(message="사용자명은 필수입니다."),
            Length(max=30, message="30문자 이내로 부탁드립니다!")
        ],
    )
    
    email = StringField(
        label="메일 주소",
        validators=[
            DataRequired(message="메일 주소는 필수입니다."),
            Email(message="메일 주소 형식을 지켜주세요!")
        ],
    )
    
    password = PasswordField(
        label="비밀번호",
        validators=[ DataRequired(message="사용자명은 필수입니다.") ],
    )

    submit = SubmitField("신규 등록")