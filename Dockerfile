FROM node:20.18-alpine
ARG HTML_DIR
WORKDIR /var/www
COPY ${HTML_DIR} ./
CMD ["node", "server/index.mjs"] 
