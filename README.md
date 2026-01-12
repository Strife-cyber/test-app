# 🚀 Server Test Application

A beautiful, modern web dashboard to test your Contabo server setup. This application displays real-time server information in an elegant, responsive interface.

## Features

- 📊 Real-time server information display
- 🎨 Modern, responsive UI with smooth animations
- 🐳 Dockerized for easy deployment
- 🔄 Auto-refreshing data every 30 seconds
- 💚 Health check endpoints
- 📱 Mobile-friendly design

## Quick Start

### Using Docker Compose (Recommended)

```bash
docker compose up -d
```

The application will be available at `http://your-server-ip:3000`

### Using Docker

```bash
# Build the image
docker build -t test-server-app .

# Run the container
docker run -d -p 3000:3000 --name test-server-app test-server-app
```

### Manual Installation

```bash
# Install dependencies
npm install

# Start the server
npm start
```

## Accessing the Application

Once running, access the dashboard at:
- **Local**: `http://localhost:3000`
- **Remote**: `http://YOUR_SERVER_IP:3000`

## API Endpoint

The application exposes an API endpoint for server information:

```
GET /api/info
```

Returns JSON with:
- Hostname
- Platform
- Architecture
- CPU cores
- Memory usage
- Uptime
- Node.js version
- Timestamp

## Stopping the Application

### Docker Compose
```bash
docker compose down
```

### Docker
```bash
docker stop test-server-app
docker rm test-server-app
```

## Project Structure

```
test-app/
├── server.js          # Express server
├── package.json       # Node.js dependencies
├── Dockerfile         # Docker image definition
├── docker-compose.yml # Docker Compose configuration
├── public/            # Static files
│   ├── index.html    # Main HTML page
│   ├── styles.css    # Styling
│   └── script.js     # Client-side JavaScript
└── README.md         # This file
```

## Customization

- Change the port by modifying `PORT` environment variable
- Customize colors in `public/styles.css`
- Modify server info in `server.js`

Enjoy testing your server! 🎉
