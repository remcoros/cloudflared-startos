#!/bin/sh
set -eu

{
    if grep -qs . /proc/net/if_inet6; then
        printf '%s\n' 'listen [::]:20241;'
    fi
} > /run/cloudflared-metrics-ipv6.conf

exec /usr/sbin/nginx -c /etc/nginx/cloudflared-metrics.conf -g 'daemon off;'
