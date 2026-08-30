# Node image use karein
FROM node:20-alpine

# Working directory set karein
WORKDIR /app

# Dependency packages copy karein
COPY package*.json ./

# Production modules install karein (Bcrypt compilation safety ke sath)
RUN npm install --production

# Baki ka poora backend source code copy karein
COPY . .

# Backend standard communication network gate open karein
EXPOSE 5000

# Server launch trigger
CMD ["npm", "start"]
