#!/bin/sh
set -eu

certificate=/etc/letsencrypt/live/snowrideschool.hopto.org/fullchain.pem
private_key=/etc/letsencrypt/live/snowrideschool.hopto.org/privkey.pem
if [ -s "$certificate" ] && [ -s "$private_key" ]; then
    cp /etc/nginx/https.conf /etc/nginx/conf.d/default.conf
else
    cp /etc/nginx/bootstrap.conf /etc/nginx/conf.d/default.conf
fi

exec nginx -g 'daemon off;'
