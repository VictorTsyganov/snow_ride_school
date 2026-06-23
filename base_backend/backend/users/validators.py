import re

from django.core.exceptions import ValidationError
from django.utils.translation import gettext

PASS_PATTERN: str = (
    r'^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!_@#$%^&+=]).{8,50}$'
)
PASS_ERROR: str = gettext(
    'Please enter a password that meets the criteria:\n'
    '    - length from 8 to 50 characters;\n'
    '    - includes at least one digit (0-9);\n'
    '    - contains at least one lowercase letter (a-z);\n'
    '    - contains at least one uppercase letter (A-Z);\n'
    '    - includes at least one special character (!_@#$%^&+=).'
)


def validate_password(value):
    """It validates the password field of the model."""
    if re.fullmatch(PASS_PATTERN, value):
        return value
    raise ValidationError(PASS_ERROR)

def validate_user_role(value):
    """It validates the user role field of the model."""

    valid_roles = {'rider', 'instructor'}
    if value in valid_roles:
        return value
    raise ValidationError(
        gettext(
            f'Invalid role: {value}. '
            f'Valid roles: {", ".join(valid_roles)}.'
        )
    )

def validate_icon(value):
    """It validates the icon field of the model."""
    
    valid_icons = {'pi pi-telegram', 'pi pi-whatsapp', 'pi pi-instagram', 'pi pi-envelope'}
    if value in valid_icons:
        return value
    raise ValidationError(
        gettext(
            f'Invalid icon: {value}. '
            f'Valid icons: {", ".join(valid_icons)}.'
        )
    )