
from pathlib import Path

basedir = Path(__file__).parent.parent

class BaseConfig:
    SECRET_KEY = "098709870987"
    WTF_CSRF_SECRET_KEY = "123412341234"

class LocalConfig(BaseConfig) :
    SQLALCHEMY_DATABASE_URI = f"sqlite:///{basedir / 'local.sqlite'}"
    SQLALCHEMY_TRACK_MODIFICATION = False
    WTF_CSRF_ENABLED = True

class TestConfig(BaseConfig) :
    SQLALCHEMY_DATABASE_URI = f"sqlite:///{basedir / 'testing.sqlite'}"
    SQLALCHEMY_TRACK_MODIFICATION = False
    WTF_CSRF_ENABLED = False

myConfig = {
    "testing" : TestConfig,
    "local" : LocalConfig
}