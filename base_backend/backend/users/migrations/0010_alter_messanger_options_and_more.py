from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('users', '0009_alter_user_password'),
    ]

    operations = [
        migrations.AlterModelOptions(
            name='messanger',
            options={
                'ordering': ('id',),
                'verbose_name': 'messanger',
                'verbose_name_plural': 'messanger',
            },
        ),
        migrations.AlterField(
            model_name='ownersiteimage',
            name='orientation',
            field=models.CharField(
                choices=[
                    ('vertical', 'Вертикальная'),
                    ('horizontal', 'Горизонтальная'),
                ],
                default='horizontal',
                max_length=50,
                verbose_name='image_orientation',
            ),
        ),
    ]
