#!/bin/bash
set -euo pipefail

cd backend

echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@ make migrations @@@@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

python manage.py makemigrations

echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@ applying migrations @@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

python manage.py migrate --fake-initial

echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@   collecting static   @@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

python manage.py collectstatic --noinput

echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@  creating superuser  @@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

if ! python manage.py shell -c "from users.models import User; print(User.objects.filter(username='snowrideschool').exists())" | grep -q "True"; then
    python manage.py uploader_messangers --delete-existing
    python manage.py uploader_messangers
    echo "Все мессенджеры импортированы!"
    
    echo "from users.models import User; \
    admin = User.objects.create_superuser('snowrideschool', 'snowrideschool@mail.ru', 'Pass_word321*'); \
    admin.username = 'snowrideschool'; \
    admin.is_superuser = 1; \
    admin.is_staff = 1; \
    admin.phone = '+79652084093'; \
    admin.first_name = 'Victor'; \
    admin.last_name = 'Tsyganov'; \
    admin.ru_first_name = 'Виктор'; \
    admin.ru_last_name = 'Цыганов'; \
    admin.role = 'admin'; \
    admin.save()" | python manage.py shell
    echo "Создан пользователь 'snowrideschool' с паролем 'Pass_word321*' и адресом электронной почты 'snowrideschool@mail.ru'"
else
    echo "Пользователь 'snowrideschool' уже существует"

fi

echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@  creating OwnerSite  @@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

if ! python manage.py shell -c "from users.models import OwnerSite; print(OwnerSite.objects.filter(label='Snow ride school').exists())" | grep -q "True"; then
    echo "from users.models import OwnerSite; \
    from users.models import User; \
    from users.models import Messanger; \
    from users.models import OwnerSiteMessangers; \
    from users.models import OwnerSiteRuMessangers; \
    user = User.objects.filter(username='snowrideschool').first(); \
    owner = OwnerSite.objects.create(label='Snow ride school'); \
    OwnerSiteMessangers.objects.create(ownersite_id=owner, messanger_id=Messanger.objects.get(id='1')); \
    OwnerSiteMessangers.objects.create(ownersite_id=owner, messanger_id=Messanger.objects.get(id='2')); \
    OwnerSiteMessangers.objects.create(ownersite_id=owner, messanger_id=Messanger.objects.get(id='3')); \
    OwnerSiteRuMessangers.objects.create(ownersite_id=owner, messanger_id=Messanger.objects.get(id='4')); \
    OwnerSiteRuMessangers.objects.create(ownersite_id=owner, messanger_id=Messanger.objects.get(id='5')); \
    OwnerSiteRuMessangers.objects.create(ownersite_id=owner, messanger_id=Messanger.objects.get(id='6')); \
    owner.label = 'Snow ride school'; \
    owner.ru_label = 'Синий мастер'; \
    owner.user = user; \
    owner.save()" | python manage.py shell
    echo "Создан объект OwnerSite с меткой 'Snow ride school'"
else
    echo "Объект OwnerSite с меткой 'Snow ride school' уже существует"

fi

echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@  run gunicorn  @@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

exec gunicorn --bind 0.0.0.0:8000 backend.wsgi
