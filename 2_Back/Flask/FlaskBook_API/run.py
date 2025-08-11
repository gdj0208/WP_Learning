
import os
from FlaskBook_API.api import api
from FlaskBook_API.api.config import config
from flask import Flask

config_name = os.environ.get("CONFIG", "local")
app = Flask(__name__)
app.config.from_object(config[config_name])

app.register_blueprint(api)