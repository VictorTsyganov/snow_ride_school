FROM node:22.17.1 AS build
WORKDIR /app
COPY . ./
RUN npm i
RUN npm run build -- --output-hashing none

FROM node:22.17.1 AS runtime
WORKDIR /app
COPY --from=build /app/dist/base_front/server ./server
COPY --from=build /app/dist/base_front/browser ./browser
ENV NODE_ENV=production
EXPOSE 4000
CMD ["node", "server/server.mjs"]
