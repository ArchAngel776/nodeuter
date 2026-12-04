FROM node:26

ARG COREPACK_VERSION=0.36.0

RUN npm install --global corepack@${COREPACK_VERSION} \
    && corepack enable yarn
