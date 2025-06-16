# FROM node:14.16 as builder

# RUN mkdir -p /usr/src/app
# WORKDIR /usr/src/app

# ARG NODE_ENV
# ENV NODE_ENV $NODE_ENV

# COPY package*.json /usr/src/app/

# RUN npm install && npm cache verify

# COPY . /usr/src/app

# RUN npm run build

# RUN mkdir -p /var/www

# RUN mv dist build server /var/www/

# RUN mv package.json node_modules /var/www/

# WORKDIR /var/www

# RUN rm -rf /usr/src/app

# CMD [ "npm", "start" ]

FROM nginx:alpine

ARG HTML_DIR

COPY ${HTML_DIR} /usr/share/nginx/html
