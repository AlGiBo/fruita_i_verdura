# Etapa 1: Compilació del projecte amb Vite (Node 22 Alpine)
FROM node:22-alpine AS builder

WORKDIR /app

# Instal·lació de dependències (compatible amb o sense package-lock.json)
COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install --no-audit --no-fund; fi

# Copiem el codi font i compilem a /app/dist
COPY . .
RUN npm run build

# Etapa 2: Servidor estàtic lleuger amb Nginx Alpine
FROM nginx:alpine

# Netegem els fitxers per defecte de Nginx
RUN rm -rf /usr/share/nginx/html/*

# Configuració de Nginx (MIME types, gzip i cache correcta per a SPA/assets)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiem la sortida compilada (HTML, CSS/JS empaquetats i imatges)
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
