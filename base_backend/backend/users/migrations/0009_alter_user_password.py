from django.db import migrations, models
import users.validators


class Migration(migrations.Migration):

    dependencies = [
        ('users', '0008_ownersiteimage_orientation'),
    ]

    operations = [
        migrations.AlterField(
            model_name='user',
            name='password',
            field=models.CharField(
                max_length=128,
                validators=[users.validators.validate_password],
                verbose_name='password',
            ),
        ),
    ]
