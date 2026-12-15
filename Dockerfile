FROM node:22-alpine AS build
WORKDIR /app
COPY site-2027/package*.json ./
RUN npm ci
COPY site-2027/index.html ./
COPY site-2027/assets ./assets
COPY site-2027/img ./img
RUN npm run build

FROM nginx:alpine
WORKDIR /usr/share/nginx/html
COPY --from=build /app/index.html ./
COPY site-2027/robots.txt site-2027/sitemap.xml site-2027/manifest.json ./
COPY site-2027/favicon.ico site-2027/apple-touch-icon.png ./
COPY --from=build /app/img ./img
COPY --from=build /app/assets/favicon.png /app/assets/LICENSE ./assets/
COPY --from=build /app/assets/css/output.css /app/assets/css/style.min.css ./assets/css/
COPY --from=build /app/assets/js/*.min.js ./assets/js/
