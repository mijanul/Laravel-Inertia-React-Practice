# Custom Dockerfile for Laravel Inertia.js with PHP 8.4
FROM mcr.microsoft.com/devcontainers/php:1-8.3-bullseye

# Install PHP 8.4 from Ondrej's repository
RUN apt-get update && apt-get install -y software-properties-common \
    && add-apt-repository ppa:ondrej/php -y \
    && apt-get update

# Install PHP 8.4 and extensions
RUN apt-get install -y \
    php8.4 \
    php8.4-cli \
    php8.4-common \
    php8.4-curl \
    php8.4-gd \
    php8.4-mbstring \
    php8.4-xml \
    php8.4-zip \
    php8.4-mysql \
    php8.4-pgsql \
    php8.4-sqlite3 \
    php8.4-redis \
    php8.4-imagick \
    php8.4-intl \
    php8.4-bcmath \
    php8.4-soap \
    php8.4-xdebug

# Set PHP 8.4 as default
RUN update-alternatives --set php /usr/bin/php8.4

# Install latest Node.js LTS
RUN curl -fsSL https://deb.nodesource.com/setup_lts.x | bash - \
    && apt-get install -y nodejs

# Install additional system packages
RUN apt-get update && apt-get install -y \
    git \
    curl \
    wget \
    unzip \
    vim \
    nano \
    htop \
    tree \
    jq \
    sqlite3 \
    && rm -rf /var/lib/apt/lists/*

# Install Composer
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

# Install global npm packages for React/Laravel development
RUN npm install -g \
    create-react-app \
    @vitejs/plugin-react \
    typescript \
    nodemon \
    pm2 \
    vite \
    eslint \
    prettier

# Install Laravel development tools
RUN composer global require \
    laravel/installer \
    laravel/pint \
    phpunit/phpunit

# Set working directory
WORKDIR /workspace

# Copy custom PHP configuration
COPY php8.4.ini /usr/local/etc/php/conf.d/custom.ini

USER vscode