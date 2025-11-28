# ---------- Build Stage ----------
FROM node:20-alpine AS builder
WORKDIR /app

# Install git
RUN apk add --no-cache git

# Clone your repo (your GitHub link)
RUN git clone https://github.com/sreepoojadampuru/librarymanagement.git .

# Go into frontend directory
WORKDIR /app/Frontend/LibraryManagement

# Install deps and build
RUN npm install
RUN npm run build

# ---------- Run Stage ----------
FROM nginx:alpine
WORKDIR /usr/share/nginx/html

# Copy nginx config if exists (optional)
COPY --from=builder /app/Frontend/LibraryManagement/nginx.conf /etc/nginx/conf.d/default.conf

# Copy built files
COPY --from=builder /app/Frontend/LibraryManagement/dist ./

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]