# KenapaIni? - Portal Explainer & Viral Context Media

Platform explainer untuk memahami dunia, dari fenomena viral hingga konsep sains yang rumit.

## 🚀 Tech Stack

- **Frontend**: React 19 + Vite + Wouter + TailwindCSS v4
- **Backend**: Express.js + TypeScript
- **Database**: PostgreSQL + Drizzle ORM
- **Authentication**: Express Session + Bcrypt
- **UI Components**: Shadcn/UI + Radix UI

## 📋 Features

### Public Interface
- **Homepage**: Featured article, trending sidebar, latest articles
- **Article View**: Markdown rendering, view counter, share buttons, related articles
- **Search**: Full-text search across title, excerpt, and tags
- **Topics**: Filter articles by tags/categories
- **SEO Ready**: Meta tags, Open Graph, structured data

### Admin Interface (Protected)
- **Authentication**: Secure login with bcrypt password hashing
- **Dashboard**: List all articles with status, views, and actions
- **Editor**: Create/edit articles with Markdown support
- **Analytics**: View counts and article performance

## 🛠️ Local Development

### Prerequisites
- Node.js 20+
- PostgreSQL database

### Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set environment variables**:
   ```bash
   # Database (automatically provided by Replit)
   DATABASE_URL=postgresql://user:password@localhost:5432/dbname
   
   # Optional: Admin credentials (defaults shown)
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=admin123
   ```

3. **Initialize database**:
   ```bash
   # Push schema to database
   npm run db:push
   
   # Seed with sample data and admin user
   tsx script/seed.ts
   ```

4. **Run development server**:
   ```bash
   npm run dev
   ```

5. **Access the app**:
   - Frontend: http://localhost:5000
   - Admin login: http://localhost:5000/admin
     - Username: `admin`
     - Password: `admin123`

## 🚢 Deployment to VPS

### 1. Prepare VPS
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 20+
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install PM2 (process manager)
sudo npm install -g pm2
```

### 2. Setup PostgreSQL Database
```bash
# Switch to postgres user
sudo -u postgres psql

# In PostgreSQL console:
CREATE DATABASE kenapaini;
CREATE USER kenapaini_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE kenapaini TO kenapaini_user;
\q
```

### 3. Deploy Application
```bash
# Clone/upload your code to VPS
cd /var/www/kenapaini

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
NODE_ENV=production
DATABASE_URL=postgresql://kenapaini_user:your_secure_password@localhost:5432/kenapaini
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_admin_password_here
SESSION_SECRET=$(openssl rand -base64 32)
EOF

# Initialize database
npm run db:push
tsx script/seed.ts

# Build application
npm run build

# Start with PM2
pm2 start npm --name "kenapaini" -- start
pm2 save
pm2 startup
```

### 4. Setup Nginx (Optional - for production domain)
```bash
# Install Nginx
sudo apt install -y nginx

# Create Nginx config
sudo nano /etc/nginx/sites-available/kenapaini
```

Add this configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/kenapaini /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Install SSL (optional but recommended)
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

### 5. Firewall Setup
```bash
sudo ufw allow 22    # SSH
sudo ufw allow 80    # HTTP
sudo ufw allow 443   # HTTPS
sudo ufw enable
```

## 📊 Database Schema

```sql
-- Users (Admin)
users (
  id: varchar(uuid) PRIMARY KEY,
  username: text UNIQUE NOT NULL,
  password: text NOT NULL (bcrypt hashed)
)

-- Articles
articles (
  id: serial PRIMARY KEY,
  title: text NOT NULL,
  slug: text UNIQUE NOT NULL,
  excerpt: text NOT NULL,
  content_markdown: text NOT NULL,
  cover_image_url: text,
  tags: text[] NOT NULL DEFAULT [],
  author_name: text NOT NULL,
  status: enum('draft','published') DEFAULT 'draft',
  published_at: timestamp,
  view_count: integer DEFAULT 0,
  created_at: timestamp DEFAULT NOW(),
  updated_at: timestamp DEFAULT NOW()
)
```

## 🔑 API Endpoints

### Public Routes
- `GET /api/articles` - Get published articles (supports ?tag, ?sort, ?limit)
- `GET /api/articles/:slug` - Get single article
- `POST /api/articles/:slug/view` - Increment view count
- `GET /api/search?q=query` - Search articles
- `GET /api/tags/:tag` - Get articles by tag

### Admin Routes (Requires Authentication)
- `POST /api/admin/login` - Login
- `POST /api/admin/logout` - Logout
- `GET /api/admin/me` - Check auth status
- `GET /api/admin/articles` - Get all articles (including drafts)
- `GET /api/admin/articles/:id` - Get article by ID
- `POST /api/admin/articles` - Create article
- `PATCH /api/admin/articles/:id` - Update article
- `DELETE /api/admin/articles/:id` - Delete article

## 🎨 Design Philosophy

"Elevated Editorial" - Kombinasi Merriweather (serif) untuk judul dan Inter (sans) untuk UI dengan fokus pada:
- Whitespace yang lega
- Typography yang kuat
- Warna biru intelektual (#3b82f6)
- Layout asimetris yang menarik
- Mobile-first responsive design

## 🔐 Security

- Passwords hashed dengan bcrypt (10 rounds)
- Session-based authentication dengan express-session
- SQL injection protection via Drizzle ORM
- Input validation dengan Zod schemas
- CSRF protection ready (dapat ditambahkan)

## 📝 License

MIT License

## 👥 Credits

Built with ❤️ untuk memberikan penjelasan yang mudah dipahami tentang dunia di sekitar kita.
