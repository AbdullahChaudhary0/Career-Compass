import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

from database import init_db
from models import (
    create_user,
    get_user_by_email,
    validate_user,
    save_assessment,
    save_recommendations,
    fetch_recommendations_by_user,
)
from ai_engine import get_recommendations
from career_data import generate_skill_gap

load_dotenv()

app = Flask(__name__)
CORS(app, origins="*")

init_db()


def error_response(message, status=400):
    return jsonify({"success": False, "error": message}), status


def success_response(data, status=200):
    return jsonify({"success": True, **data}), status


@app.route("/register", methods=["POST"])
def register():
    body = request.get_json(silent=True) or {}

    full_name = (body.get("full_name") or "").strip()
    email = (body.get("email") or "").strip().lower()
    password = body.get("password") or ""
    confirm_password = body.get("confirm_password") or ""

    if not full_name:
        return error_response("Full name is required.")
    if not email or "@" not in email:
        return error_response("A valid email address is required.")
    if len(password) < 6:
        return error_response("Password must be at least 6 characters.")
    if password != confirm_password:
        return error_response("Passwords do not match.")

    if get_user_by_email(email):
        return error_response("An account with this email already exists.", 409)

    user_id = create_user(full_name, email, password)
    return success_response({"message": "Account created successfully.", "user_id": user_id}, 201)


@app.route("/login", methods=["POST"])
def login():
    body = request.get_json(silent=True) or {}

    email = (body.get("email") or "").strip().lower()
    password = body.get("password") or ""

    if not email or not password:
        return error_response("Email and password are required.")

    user = validate_user(email, password)
    if not user:
        return error_response("Invalid email or password.", 401)

    return success_response({
        "message": "Login successful.",
        "user": {
            "id": user["id"],
            "full_name": user["full_name"],
            "email": user["email"],
        },
    })


@app.route("/assessment", methods=["POST"])
def assessment():
    body = request.get_json(silent=True) or {}

    user_id = body.get("user_id")
    cgpa = body.get("cgpa")
    qualification = (body.get("qualification") or "").strip()
    degree = (body.get("degree") or "").strip()
    skills = body.get("skills") or []
    interests = body.get("interests") or []
    experience = (body.get("experience") or "").strip()
    work_preference = (body.get("work_preference") or "").strip()
    preferred_work_type = (body.get("preferred_work_type") or "").strip()

    if not user_id:
        return error_response("user_id is required.")
    if not qualification:
        return error_response("Qualification is required.")
    if not degree:
        return error_response("Degree is required.")
    if not skills:
        return error_response("At least one skill is required.")
    if not interests:
        return error_response("At least one interest is required.")
    if not experience:
        return error_response("Experience level is required.")
    if not work_preference:
        return error_response("Work preference is required.")
    if not preferred_work_type:
        return error_response("Preferred work type is required.")

    save_assessment(
        user_id, cgpa, qualification, degree,
        skills, interests, experience, work_preference, preferred_work_type,
    )

    careers = get_recommendations(
        cgpa=cgpa,
        skills=skills,
        interests=interests,
        experience=experience,
        work_preference=work_preference,
        preferred_work_type=preferred_work_type,
        degree=degree,
        qualification=qualification,
    )

    save_recommendations(user_id, careers)

    return success_response({"recommendations": careers}, 200)


@app.route("/recommendations", methods=["GET"])
def recommendations():
    user_id = request.args.get("user_id")
    if not user_id:
        return error_response("user_id query parameter is required.")

    recs = fetch_recommendations_by_user(int(user_id))
    return success_response({"recommendations": recs})


@app.route("/skill-gap", methods=["GET"])
def skill_gap():
    target_career = request.args.get("target_career", "").strip()
    user_skills_raw = request.args.get("user_skills", "")

    if not target_career:
        return error_response("target_career query parameter is required.")

    user_skills = [s.strip() for s in user_skills_raw.split(",") if s.strip()] if user_skills_raw else []

    result = generate_skill_gap(user_skills, target_career)
    if result is None:
        return error_response(f"Career '{target_career}' not found.", 404)

    return success_response({"skill_gap": result})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    debug = os.environ.get("FLASK_DEBUG", "1") == "1"
    app.run(host="0.0.0.0", port=port, debug=debug)
