
import sqlite3

connection = sqlite3.connect("team.db")
cursor = connection.cursor()

cursor.execute("SELECT * FROM members")

members = cursor.fetchall()

print("\nTEAM MEMBERS\n")

for member in members:
    status = "Available" if member[3] else "Unavailable"

    print(
        f"ID: {member[0]} | "
        f"Name: {member[1]} | "
        f"Role: {member[2]} | "
        f"Status: {status}"
    )

connection.close()
