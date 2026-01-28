#!/bin/bash

cd backend

echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@ preparing migrations @@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

python manage.py makemigrations
python manage.py migrate

echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@   collecting static   @@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

python manage.py collectstatic --noinput

echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@  import messangers  @@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

python manage.py uploader_messangers --delete-existing
python manage.py uploader_messangers

echo "Все мессенджеры импортированы!"

echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@  creating superuser  @@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

if ! python manage.py shell -c "from users.models import User; print(User.objects.filter(username='siteowner').exists())" | grep -q "True"; then
    echo "from users.models import User; \
    admin = User.objects.create_superuser('siteowner', 'siteowner@email.com', 'Pass_word123*'); \
    admin.username = 'siteowner'; \
    admin.is_superuser = 1; \
    admin.is_staff = 1; \
    admin.phone = '+799911122233'; \
    admin.first_name = 'site'; \
    admin.last_name = 'owner'; \
    admin.ru_first_name = 'владелец'; \
    admin.ru_last_name = 'сайта'; \
    admin.role = 'admin'; \
    admin.save()" | python manage.py shell
    echo "Создан пользователь 'siteowner' с паролем 'Pass_word123*' и адресом электронной почты 'siteowner@email.com'"
else
    echo "Пользователь 'siteowner' уже существует"

fi

echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@  creating OwnerSite  @@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

if ! python manage.py shell -c "from users.models import OwnerSite; print(OwnerSite.objects.filter(label='site label').exists())" | grep -q "True"; then
    echo "from users.models import OwnerSite; \
    from users.models import User; \
    from users.models import Messanger; \
    from users.models import OwnerSiteMessangers; \
    from users.models import OwnerSiteRuMessangers; \
    user = User.objects.filter(username='siteowner').first(); \
    owner = OwnerSite.objects.create(label='site label'); \
    OwnerSiteMessangers.objects.create(ownersite_id=owner, messanger_id=Messanger.objects.get(id='1')); \
    OwnerSiteMessangers.objects.create(ownersite_id=owner, messanger_id=Messanger.objects.get(id='2')); \
    OwnerSiteMessangers.objects.create(ownersite_id=owner, messanger_id=Messanger.objects.get(id='3')); \
    OwnerSiteRuMessangers.objects.create(ownersite_id=owner, messanger_id=Messanger.objects.get(id='4')); \
    OwnerSiteRuMessangers.objects.create(ownersite_id=owner, messanger_id=Messanger.objects.get(id='5')); \
    OwnerSiteRuMessangers.objects.create(ownersite_id=owner, messanger_id=Messanger.objects.get(id='6')); \
    owner.label = 'Site label'; \
    owner.ru_label = 'Заголовок сайта'; \
    owner.user = user; \
    owner.save()" | python manage.py shell
    echo "Создан объект OwnerSite с меткой 'site label'"
else
    echo "Объект OwnerSite с меткой 'site label' уже существует"

fi

echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@  run gunicorn  @@@@@@@@@@@@@@@@@@@@@@@@@@@
echo @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

gunicorn --bind 0.0.0.0:8000 backend.wsgi
