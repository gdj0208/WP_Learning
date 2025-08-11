from FlaskBook_API.api.config.base import BaseConfig

class LocalConfig(BaseConfig) :
    TESTING = True
    DEBUG = True