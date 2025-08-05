
from flask_wtf.file import FileAllowed, FileField, FileRequired
from flask_wtf.form import FlaskForm
from wtforms.fields.simple import SubmitField
from wtforms.validators import DataRequired

class UploadImageForm(FlaskForm) :
    # 파일 업로드에 필요한 유효성 검증을 설정
    image = FileField(
        validators=[
            FileRequired("이미지 파일을 지정해주세요!"),
            FileAllowed(["png", "jpg", "jpeg"], "지원되지 않는 파일 형식입니다."),
            DataRequired()
        ]
    )
    submit = SubmitField("업로드")

class DetectorForm(FlaskForm) :
    submit = SubmitField("감지")

class DeleteForm(FlaskForm) :
    submit = SubmitField("이미지 삭제")