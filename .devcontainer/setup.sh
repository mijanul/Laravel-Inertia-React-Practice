#!/bin/bash

echo "🚀 Setting up development environment..."

# Update package lists
sudo apt-get update

# Install additional PHP extensions if needed
sudo apt-get install -y \
    php8.2-curl \
    php8.2-gd \
    php8.2-mbstring \
    php8.2-xml \
    php8.2-zip \
    php8.2-mysql \
    php8.2-pgsql \
    php8.2-sqlite3 \
    php8.2-redis \
    php8.2-imagick

# Install Composer if not already installed
if ! command -v composer &> /dev/null; then
    echo "📦 Installing Composer..."
    curl -sS https://getcomposer.org/installer | php
    sudo mv composer.phar /usr/local/bin/composer
    sudo chmod +x /usr/local/bin/composer
fi

# Install global npm packages
echo "📦 Installing global npm packages..."
npm install -g \
    @vue/cli \
    @angular/cli \
    create-react-app \
    typescript \
    ts-node \
    nodemon \
    pm2 \
    vite

# Install PHP development tools globally
echo "🔧 Installing PHP development tools..."
composer global require \
    laravel/installer \
    symfony/cli \
    phpunit/phpunit \
    squizlabs/php_codesniffer \
    friendsofphp/php-cs-fixer

# Add Composer global bin to PATH
echo 'export PATH="$PATH:$HOME/.composer/vendor/bin"' >> ~/.bashrc

# Install project dependencies if package.json exists
if [ -f "package.json" ]; then
    echo "📦 Installing npm dependencies..."
    npm install
fi

# Install project dependencies if composer.json exists
if [ -f "composer.json" ]; then
    echo "📦 Installing composer dependencies..."
    composer install
fi

# Create common directories
mkdir -p logs temp uploads

# Set permissions
sudo chown -R vscode:vscode /workspace
chmod -R 755 /workspace

echo "✅ Laravel Inertia.js development environment setup complete!"
echo "🐘 PHP Version: $(php --version | head -n 1)"
echo "📦 Node Version: $(node --version)"
echo "📦 NPM Version: $(npm --version)"
echo "🎵 Composer Version: $(composer --version)"

# Display useful information
echo ""
echo "🎯 Laravel Inertia.js Quick Commands:"
echo "  - Start Laravel server: php artisan serve --host=0.0.0.0 --port=8000"
echo "  - Start Vite dev server: npm run dev"
echo "  - Build assets: npm run build"
echo "  - Run PHP tests: php artisan test"
echo "  - Run migrations: php artisan migrate"
echo "  - Clear cache: php artisan cache:clear"
echo "  - Install Inertia: composer require inertiajs/inertia-laravel && npm install @inertiajs/react"
echo ""
echo "🔧 Development URLs:"
echo "  - Laravel: http://localhost:8000"
echo "  - Vite HMR: http://localhost:5173"