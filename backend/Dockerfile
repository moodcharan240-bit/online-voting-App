# Use the official Node.js Alpine image as the base (Alpine is very lightweight)
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json first to leverage Docker cache
COPY package*.json ./

# Install the backend dependencies
RUN npm install

# Copy the rest of the backend source code into the container
COPY . .

# Expose port 5000 so the outside world can connect to the server
EXPOSE 5000

# Command to start the application using nodemon for development
CMD ["npx", "nodemon", "server.js"]
