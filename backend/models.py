from database import get_connection
from werkzeug.security import generate_password_hash, check_password_hash


def create_user(full_name, email, password):
    conn = get_connection()
    cursor = conn.cursor()
    hashed = generate_password_hash(password, method="pbkdf2:sha256")
    cursor.execute(
        "INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)",
        (full_name, email, hashed),
    )
    conn.commit()
    user_id = cursor.lastrowid
    conn.close()
    return user_id


def get_user_by_email(email):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE email = ?", (email,))
    row = cursor.fetchone()
    conn.close()
    return dict(row) if row else None


def validate_user(email, password):
    user = get_user_by_email(email)
    if user and check_password_hash(user["password"], password):
        return user
    return None


def save_assessment(user_id, cgpa, qualification, degree, skills, interests,
                    experience, work_preference, preferred_work_type):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        """INSERT INTO assessments
           (user_id, cgpa, qualification, degree, skills, interests,
            experience, work_preference, preferred_work_type)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
        (
            user_id,
            cgpa,
            qualification,
            degree,
            ",".join(skills) if isinstance(skills, list) else skills,
            ",".join(interests) if isinstance(interests, list) else interests,
            experience,
            work_preference,
            preferred_work_type,
        ),
    )
    conn.commit()
    assessment_id = cursor.lastrowid
    conn.close()
    return assessment_id


def get_latest_assessment(user_id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "SELECT * FROM assessments WHERE user_id = ? ORDER BY created_at DESC LIMIT 1",
        (user_id,),
    )
    row = cursor.fetchone()
    conn.close()
    return dict(row) if row else None


def save_recommendations(user_id, careers):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM recommendations WHERE user_id = ?", (user_id,))
    for career in careers:
        cursor.execute(
            "INSERT INTO recommendations (user_id, career_name, match_percentage) VALUES (?, ?, ?)",
            (user_id, career["career_name"], career["match_percentage"]),
        )
    conn.commit()
    conn.close()


def fetch_recommendations_by_user(user_id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "SELECT * FROM recommendations WHERE user_id = ? ORDER BY match_percentage DESC",
        (user_id,),
    )
    rows = cursor.fetchall()
    conn.close()
    return [dict(r) for r in rows]
