FROM rust:1.99-bookworm AS build
WORKDIR /app
COPY Cargo.toml .
COPY src ./src
RUN cargo build --release --bin server

FROM rust:1.99-bookworm
WORKDIR /app
COPY --from=build /app/target/release/server ./server
ENV APP_ENV=production APP_DEBUG=false CACHE_STORE=memory SESSION_DRIVER=cookie QUEUE_CONNECTION=sync
EXPOSE 80
CMD ["sh", "-c", "export SERVER_HOST=0.0.0.0 SERVER_PORT=${PORT:-80}; exec ./server"]
