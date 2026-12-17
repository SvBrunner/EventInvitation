FROM nginx:1.27-alpine

COPY . /usr/share/nginx/html/

# Skripte in /docker-entrypoint.d/ führt das nginx-Image vor dem Start aus
COPY --chmod=755 docker/40-write-config.sh /docker-entrypoint.d/40-write-config.sh

ENV API_BASE_URL=http://localhost:5162
EXPOSE 80
