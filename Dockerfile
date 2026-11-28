# CLOUDFLARED_IMAGE is passed in by the manifest; see UPDATING.md for the pin.
ARG CLOUDFLARED_IMAGE=cloudflare/cloudflared:latest

FROM $CLOUDFLARED_IMAGE AS cloudflared

# The upstream image is distroless: no shell, and a non-root default user. Both
# cf-login.sh and every SubContainer.exec need one, so only the binary is kept.
FROM debian:13-slim@sha256:8aa5a7bf5a1955bddbe7d74fcdd0b91ab30e74362a8b73af672b0481b35b44a0

RUN \
    apt-get update && \
    DEBIAN_FRONTEND=noninteractive apt-get install --no-install-recommends -y \
        ca-certificates nginx && \
    apt-get autoclean && \
    rm -rf \
      /var/lib/apt/lists/* \
      /var/tmp/* \
      /tmp/*

COPY --chmod=0755 --from=cloudflared /usr/local/bin/cloudflared /usr/local/bin/cloudflared

COPY --chmod=0755 scripts/cf-login.sh /usr/local/bin/cf-login.sh
COPY --chmod=0755 scripts/start-metrics-proxy.sh /usr/local/bin/start-metrics-proxy.sh
COPY assets/metrics-nginx.conf /etc/nginx/cloudflared-metrics.conf
