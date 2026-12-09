FROM nginx:alpine

# Configuració lleugera de Nginx amb gzip i memòria cau per a fitxers estàtics
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiem els fitxers estàtics purs (HTML5, CSS3, JS i il·lustracions)
COPY index.html /usr/share/nginx/html/index.html
COPY style.css /usr/share/nginx/html/style.css
COPY app.js /usr/share/nginx/html/app.js
COPY src/assets /usr/share/nginx/html/src/assets

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
