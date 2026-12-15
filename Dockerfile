FROM node:24 AS build
COPY . /app
WORKDIR /app
RUN yarn && yarn build-embed

FROM joseluisq/static-web-server:2.44-alpine
COPY --from=build /app/dist /public

CMD ["static-web-server", "--root", "/public", "--port", "80", "--page404", "/public/index.html", "--redirect-trailing-slash", "false"]
