import csv

from django.conf import settings
from django.core.management.base import BaseCommand

from users.models import Messanger


class Command(BaseCommand):

    help = 'Удаление/запись данных о мессенджерах из csv в базу данных.'

    def add_arguments(self, parser):
        parser.add_argument(
            '--delete-existing',
            action='store_true',
            dest='delete_existing',
            default=False,
            help='Удаление/запись данных о мессенджерах из csv в базу данных.',
        )

    def handle(self, *args, **options):
        if options['delete_existing']:
            Messanger.objects.all().delete()
            self.stdout.write(self.style.SUCCESS('БД очищена.'))
        else:
            with open(settings.DATA_DIR / 'messangers.csv',
                      'r', encoding='utf-8') as file:
                reader = list(csv.reader(file))
                for i in range(len(reader)):
                    try:
                        Messanger.objects.get_or_create(
                            id=reader[i][0],
                            icon=reader[i][1],
                            link=reader[i][2],
                            info=reader[i][3],
                            messanger_name=reader[i][4]
                        )
                    except Exception as err:
                        print(
                            f'Строка {i + 1} {reader[i]} из файла'
                            f' messangers.csv не была загружена'
                            f' в БД. Ошибка: {err}')
            print('Загрузка данных в базу завершена.')
