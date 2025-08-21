# Server Deployment Guide for api.ciphra.in

## 🎯 Overview

Your frontend is configured to use `http://api.ciphra.in/api`, but the server at that domain is not running your API code. This guide will help you deploy your server to make the API endpoints work.

## 📋 Prerequisites

1. **Server Access**: You need access to deploy code to `api.ciphra.in`
2. **Domain Configuration**: The domain should point to your server
3. **Node.js**: Server should have Node.js installed
4. **MongoDB**: Database should be accessible

## 🚀 Deployment Options

### Option 1: Direct Server Deployment

If you have direct access to the server at `api.ciphra.in`:

1. **Upload Server Code**
   ```bash
   # Copy your server directory to the server
   scp -r server/ user@api.ciphra.in:/path/to/app/
   ```

2. **Install Dependencies**
   ```bash
   cd /path/to/app/server
   npm install
   ```

3. **Set Environment Variables**
   ```bash
   # Create .env file
   cp .env.example .env
   # Edit .env with your database and JWT secrets
   ```

4. **Start the Server**
   ```bash
   # For development
   npm run dev
   
   # For production (using PM2)
   npm install -g pm2
   pm2 start app.js --name "dos-api"
   pm2 save
   pm2 startup
   ```

### Option 2: Using PM2 for Production

1. **Install PM2**
   ```bash
   npm install -g pm2
   ```

2. **Create PM2 Configuration**
   Create `ecosystem.config.js`:
   ```javascript
   module.exports = {
     apps: [{
       name: 'dos-api',
       script: 'app.js',
       instances: 1,
       autorestart: true,
       watch: false,
       max_memory_restart: '1G',
       env: {
         NODE_ENV: 'production',
         PORT: 5000
       }
     }]
   };
   ```

3. **Start with PM2**
   ```bash
   pm2 start ecosystem.config.js
   pm2 save
   pm2 startup
   ```

### Option 3: Using Docker

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   EXPOSE 5000
   CMD ["node", "app.js"]
   ```

2. **Build and Run**
   ```bash
   docker build -t dos-api .
   docker run -p 5000:5000 dos-api
   ```

## 🔧 Server Configuration

### 1. **Update CORS Settings**
Make sure your `app.js` has the correct CORS configuration:

```javascript
app.use(cors({
  origin: ['https://dosadsexpence.in', 'http://localhost:3000', 'http://localhost:5173', '*'],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));
```

### 2. **Environment Variables**
Create `.env` file in the server directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=production
```

### 3. **Nginx Configuration** (if using nginx)
If you're using nginx as a reverse proxy, configure it:

```nginx
server {
    listen 80;
    server_name api.ciphra.in;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🧪 Testing Deployment

### 1. **Health Check**
```bash
curl http://api.ciphra.in/api/health
```

### 2. **Auth Endpoints**
```bash
# Test user login
curl -X POST http://api.ciphra.in/api/auth/user/login \
  -H "Content-Type: application/json" \
  -d '{"name":"test","pin":"1234"}'
```

### 3. **Region Endpoints**
```bash
# Test regions
curl http://api.ciphra.in/api/region
```

## 🔍 Troubleshooting

### Common Issues:

1. **404 Errors**
   - Check if server is running: `pm2 status`
   - Check logs: `pm2 logs dos-api`
   - Verify routes are configured correctly

2. **CORS Errors**
   - Check CORS configuration in `app.js`
   - Verify allowed origins include your frontend domain

3. **Database Connection**
   - Check MongoDB connection string
   - Verify database is accessible from server

4. **Port Issues**
   - Check if port 5000 is available
   - Verify nginx is proxying correctly

### Debug Commands:

```bash
# Check server status
pm2 status

# View logs
pm2 logs dos-api

# Restart server
pm2 restart dos-api

# Check nginx status
sudo systemctl status nginx

# Check nginx logs
sudo tail -f /var/log/nginx/error.log
```

## 📊 Monitoring

### 1. **PM2 Monitoring**
```bash
pm2 monit
```

### 2. **Log Monitoring**
```bash
pm2 logs dos-api --lines 100
```

### 3. **Health Monitoring**
Set up a simple health check script:

```javascript
// health-check.js
const http = require('http');

const options = {
  hostname: 'api.ciphra.in',
  port: 80,
  path: '/api/health',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  res.on('data', (d) => {
    console.log('Response:', d.toString());
  });
});

req.on('error', (e) => {
  console.error('Error:', e);
});

req.end();
```

## 🚀 Quick Deployment Checklist

- [ ] Server code uploaded to `api.ciphra.in`
- [ ] Dependencies installed (`npm install`)
- [ ] Environment variables configured (`.env`)
- [ ] Server started (PM2 or direct)
- [ ] CORS configured correctly
- [ ] Nginx configured (if using)
- [ ] Health check endpoint working
- [ ] Auth endpoints tested
- [ ] Frontend can connect successfully

## 📞 Support

If you encounter issues:

1. Check server logs: `pm2 logs dos-api`
2. Verify environment variables
3. Test endpoints manually with curl
4. Check nginx configuration (if applicable)
5. Verify database connectivity

---

**Status**: Ready for Deployment  
**Last Updated**: January 2024  
**Version**: 1.0.0
