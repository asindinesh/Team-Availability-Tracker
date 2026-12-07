
from flask import Flask, request, jsonify
from flask_cors import CORS

from database import get_connection, initialize_database

app = Flask(__name__)
CORS(app)


# Initialize database
initialize_database()


# Home route
@app.route("/")
def home():
    return jsonify({
        "message": "Team Availability Tracker API is running!"
    })


# GET all team members
@app.route("/members", methods=["GET"])
def get_members():

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("SELECT * FROM members")
    members = cursor.fetchall()

    connection.close()

    result = []

    for member in members:
        result.append({
            "id": member["id"],
            "name": member["name"],
            "role": member["role"],
            "available": bool(member["available"])
        })

    return jsonify(result), 200


# PATCH member availability
@app.route("/members/<int:member_id>", methods=["PATCH"])
def update_member(member_id):

    data = request.get_json(silent=True)

    if not isinstance(data, dict) or "available" not in data:
        return jsonify({
            "error": "Availability field is required"
        }), 400

    available = data["available"]

    if not isinstance(available, bool):
        return jsonify({
            "error": "Availability must be true or false"
        }), 400

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        "UPDATE members SET available = ? WHERE id = ?",
        (int(available), member_id)
    )

    if cursor.rowcount == 0:
        connection.close()

        return jsonify({
            "error": "Member not found"
        }), 404

    connection.commit()

    cursor.execute(
        "SELECT * FROM members WHERE id = ?",
        (member_id,)
    )

    member = cursor.fetchone()

    connection.close()

    return jsonify({
        "message": "Availability updated successfully",
        "member": {
            "id": member["id"],
            "name": member["name"],
            "role": member["role"],
            "available": bool(member["available"])
        }
    }), 200


if __name__ == "__main__":
    app.run(debug=True, port=5000)
