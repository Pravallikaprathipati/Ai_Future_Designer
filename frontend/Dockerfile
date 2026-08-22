# Build and serve the frontend using nginx
FROM node:18-alpine as build
WORKDIR /app
COPY package.json package-lock.json* ./
COPY . .
RUN npm ci --silent && npm run build

FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
# Override default nginx conf to enable SPA routing
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
