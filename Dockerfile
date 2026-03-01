FROM node:14
# 🚩 VULNERABLE: Using old base image and hardcoded env
ENV ADMIN_TOKEN="secret-admin-token-2026"
COPY . .
RUN npm install
CMD ["node", "server.js"]