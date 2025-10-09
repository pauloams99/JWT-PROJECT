"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required


api = Blueprint('api', __name__)
bcrypt = Bcrypt()


# Allow CORS requests to this API
CORS(api)


@api.route('/user', methods=['POST'])
def create_user():
    email = request.json.get('email')
    if email is not None:
        user = User.query.filter_by(email=email).first()
        if user is not None:
            return jsonify({"msg": "User already exist"}), 400
    else:
        return jsonify({"msg": "email is required"}), 400

    password = request.json.get('password')
    if password is None:
        return jsonify({"msg": "password is required"}), 400
    elif len(password) < 8:
        return jsonify({"msg": "password should be min 8 characters long"}), 400

    user = User()
    user.name = request.json.get('name')
    user.email = email

    hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
    user.password = hashed_password
    user.is_active = True

    db.session.add(user)
    db.session.commit()

    access_token = create_access_token(identity=email)
    return jsonify({"access_token": access_token, "user": user.serialize()}), 201


@api.route('/user/login', methods=['POST'])
def login():
    email = request.json.get('email')
    password = request.json.get('password')

    if email is None or password is None:
        return jsonify({"msg": "Email or password are required"}), 400

    user = User.query.filter_by(email=email).first()
    if user is None:
        return jsonify({"msg": "User does not exist"}), 400

    if not bcrypt.check_password_hash(user.password, password):
        return jsonify({"msg": "Password invalid"}), 400

    access_token = create_access_token(identity=email)
    return jsonify({"access_token": access_token, "user": user.serialize()}), 200


@api.route('/private', methods=['GET'])
@jwt_required()
def private_endpoint():
    current_user_email = get_jwt_identity()
    user = User.query.filter_by(email=current_user_email).first()

    if user is None:
        return jsonify({"msg": "User not found"}), 404

    return jsonify({"message": f"Welcome to your private menu, {user.name}!"}), 200
