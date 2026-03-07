# Stage 1: Build the React Application
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Build the app using Vite
COPY . .
RUN npm run build

# Stage 2: Serve the static files using Nginx
FROM nginx:alpine

# Copy custom Nginx configuration to proxy /api requests
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the built Vite dist folder from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
