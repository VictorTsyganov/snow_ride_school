FROM python:3.14-slim

RUN apt-get update && \
    apt-get install -y dos2unix

RUN python -m pip install --upgrade pip

RUN pip install gunicorn==23.0.0

WORKDIR /app

COPY requirements.txt .

RUN pip install -r requirements.txt --no-cache-dir

COPY . .

RUN dos2unix run_django_not_prod.sh

CMD ["bash", "run_django_not_prod.sh"]