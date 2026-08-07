FROM golang:1.24-alpine AS build
WORKDIR /src
COPY go.mod ./
RUN go mod download
COPY . .
RUN go mod tidy && \
    go mod verify && \
    CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/nexterp-api ./cmd/server && \
    CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/nexterp-site ./cmd/site

FROM alpine:3.21
RUN adduser -D -u 10001 nexterp
USER nexterp
COPY --from=build /out/nexterp-api /usr/local/bin/nexterp-api
COPY --from=build /out/nexterp-site /usr/local/bin/nexterp-site
EXPOSE 8080
ENTRYPOINT ["nexterp-api"]
