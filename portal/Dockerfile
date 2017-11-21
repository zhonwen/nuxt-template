FROM node:8.9.1

RUN mkdir -p /usr/src/app
WORKDIR /usr/src/app

ARG NODE_ENV
ENV NODE_ENV $NODE_ENV
COPY package.json /usr/src/app/
RUN npm install && npm cache clean --force
COPY . /usr/src/app
RUN npm run build

RUN mkdir -p /var/www
RUN mv dist config server /var/www/
RUN mv package.json node_modules /var/www/server

WORKDIR /var/www/server
RUN rm -rf /usr/src/app

CMD [ "npm", "start" ]
