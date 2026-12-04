FROM golang:1.27-bookworm AS build
WORKDIR /app
COPY go.mod ./
RUN go mod download
COPY . .
RUN go mod tidy && CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/server .

FROM gcr.io/distroless/base-debian12:nonroot
WORKDIR /app
COPY --from=build /out/server ./server
ENV APP_ENV=production APP_DEBUG=false CACHE_STORE=memory SESSION_DRIVER=cookie QUEUE_CONNECTION=sync
EXPOSE 80
ENTRYPOINT ["./server"]
