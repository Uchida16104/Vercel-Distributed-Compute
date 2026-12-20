# Build stage
FROM ubuntu:24.04 AS build

ENV DEBIAN_FRONTEND=noninteractive

# Install Drogon and all required development dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    cmake \
    libdrogon-dev \
    libbrotli-dev \
    libhiredis-dev \
    libjsoncpp-dev \
    libmariadb-dev \
    libmariadb-dev-compat \
    libpq-dev \
    libsqlite3-dev \
    libyaml-cpp-dev \
    uuid-dev \
    zlib1g-dev \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy source files
COPY CMakeLists.txt ./
COPY src ./src

# Configure and compile
RUN cmake -S . -B build \
        -DCMAKE_BUILD_TYPE=Release \
    && cmake --build build --config Release -j2


# Runtime stage
FROM ubuntu:24.04 AS runtime

ENV DEBIAN_FRONTEND=noninteractive

# Install runtime libraries
RUN apt-get update && apt-get install -y --no-install-recommends \
    libdrogon1t64 \
    libjsoncpp25 \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy compiled executable
COPY --from=build /app/build/server ./server

# Check dynamic library dependencies
RUN set -eux; \
    ldd ./server; \
    ! ldd ./server | grep -q "not found"

ENV PORT=80

EXPOSE 80

CMD ["sh", "-c", "exec ./server"]
