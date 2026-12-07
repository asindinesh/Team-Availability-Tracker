
import sqlite3

DATABASE = "team.db"


def get_connection():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS members (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            role TEXT NOT NULL,
            available BOOLEAN NOT NULL DEFAULT 0
        )
    """)

    cursor.execute("SELECT COUNT(*) FROM members")
    count = cursor.fetchone()[0]

    if count == 0:

        sample_members = [
            ("Arun", "Frontend Developer", 1),
            ("Priya", "Backend Developer", 0),
            ("Rahul", "UI/UX Designer", 1),
            ("Divya", "Data Analyst", 1),
            ("Karthik", "Python Developer", 0),
            ("Sneha", "Project Manager", 1),
            ("Vikram", "Software Tester", 0)
        ]

        cursor.executemany("""
            INSERT INTO members (name, role, available)
            VALUES (?, ?, ?)
        """, sample_members)

    connection.commit()
    connection.close()


if __name__ == "__main__":
    initialize_database()
    print("Database initialized successfully!")
