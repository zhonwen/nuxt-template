#FROM node:8.9.4

#RUN mkdir -p /usr/src/app
#WORKDIR /usr/src/app

#ARG NODE_ENV
#ENV NODE_ENV $NODE_ENV
#COPY package.json /usr/src/app/
#RUN npm install && npm cache verify
#COPY . /usr/src/app
#RUN npm run build

#RUN mkdir -p /var/www
#RUN mv dist build server /var/www/
#RUN mv package.json node_modules /var/www/

#WORKDIR /var/www
#RUN rm -rf /usr/src/app

#CMD [ "npm", "start" ]


FROM node:14.16 as builder

# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
# A wildcard is used to ensure both package.json AND package-lock.json are copied
# where available (npm@5+)

COPY package*.json .npmrc ./

RUN npm install && npm cache verify

# Bundle app source
COPY . .

RUN npm run build

FROM nginx:alpine

COPY --from=builder /usr/src/app/dist /usr/share/nginx/html
