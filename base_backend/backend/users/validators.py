import re

from django.core.exceptions import ValidationError
from django.utils.translation import gettext

PASS_PATTERN: str = (
    r'^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!_@#$%^&+=]).{8,50}$'
)
PASS_ERROR: str = gettext(
    'Введите пароль, который удовлетворяет критериям:\n'
    '    - длина от 8 до 50 символов;\n'
    '    - включает хотя бы одну цифру (0-9);\n'
    '    - включает хотя бы одну прописную букву (a-z);\n'
    '    - включает хотя бы одну заглавную букву (A-Z);\n'
    '    - включает хотя бы один специальный символ (!_@#$%^&+=).'
)


def validate_password(value):
    """Производит валидацию поля модели для пароля."""
    if re.fullmatch(PASS_PATTERN, value):
        return value
    raise ValidationError(PASS_ERROR)