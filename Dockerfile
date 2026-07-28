FROM node:21 AS build
WORKDIR /app
COPY app .
RUN yarn && yarn build

FROM joseluisq/static-web-server:2.38-alpine

RUN addgroup -S appuser --gid 13344 && \
        adduser -S appuser -G appuser --uid 13344 && \
        chown -R appuser:appuser /public 
COPY --chown=appuser:appuser --from=build /app/dist /public/invoice

COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

EXPOSE 8080
USER appuser
ENTRYPOINT ["/docker-entrypoint.sh"]
