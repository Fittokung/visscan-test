FROM node:20-slim
# 🚩 VULNERABLE: Using old base image and hardcoded env
COPY . .
RUN npm install
CMD ["node", "server.js"]