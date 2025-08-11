
from flask import Flask, jsonify, request, Blueprint
from FlaskBook_API.api import calculation

'''
'''
api = Blueprint('api', __name__)

@api.get("/")
def index() :
    return jsonify({"column" : "value"}), 201

@api.post("/detect")
def detection() :
    return calculation.detection(request)