"""Trusted CLI command to provision an initial Admin account without echoing secrets."""

import getpass
import sys

from app.core.config import get_settings
from app.core.database import get_session_factory
from app.services.auth_service import create_admin_user


def main() -> int:
    """Prompt for admin details, hash password with Argon2id, and store in PostgreSQL."""
    print("PlacementReady — Provision Admin Account")
    full_name = input("Full name: ").strip()
    if len(full_name) < 2:
        print("Error: Full name must be at least 2 characters.", file=sys.stderr)
        return 1

    email = input("Admin email: ").strip()
    if "@" not in email:
        print("Error: A valid email address is required.", file=sys.stderr)
        return 1

    password = getpass.getpass("Password (hidden): ")
    confirm_password = getpass.getpass("Confirm password (hidden): ")
    if password != confirm_password:
        print("Error: Passwords do not match.", file=sys.stderr)
        return 1

    settings = get_settings()
    session_factory = get_session_factory()
    db = session_factory()
    try:
        admin = create_admin_user(
            db,
            settings,
            full_name=full_name,
            email=email,
            password=password,
        )
        print(f"Admin account created successfully for {admin.email} (id={admin.id}).")
        return 0
    except ValueError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    finally:
        db.close()


if __name__ == "__main__":
    raise SystemExit(main())
