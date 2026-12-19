
FROM dunglas/frankenphp:1-php8.4-bookworm

WORKDIR /app

# Install PHP extensions
RUN install-php-extensions zip

# Install Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# Copy application source
COPY . .

# Create Laravel writable directories BEFORE Composer scripts execute
RUN set -eux; \
    mkdir -p \
        bootstrap/cache \
        storage/framework/cache/data \
        storage/framework/sessions \
        storage/framework/views \
        storage/logs; \
    chmod -R ug+rwX bootstrap/cache storage; \
    composer install \
        --no-dev \
        --prefer-dist \
        --no-interaction \
        --no-progress \
        --optimize-autoloader; \
    chown -R www-data:www-data storage bootstrap/cache

# Configure FrankenPHP
COPY Caddyfile /etc/frankenphp/Caddyfile

ENV APP_ENV=production \
    APP_DEBUG=false \
    CACHE_STORE=array \
    SESSION_DRIVER=array \
    QUEUE_CONNECTION=sync \
    PORT=80

EXPOSE 80

CMD ["frankenphp", "run", "--config", "/etc/frankenphp/Caddyfile"]
