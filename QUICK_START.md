# Quick Start Guide

## Your Server is Running!

The Next.js server is running on **port 3001** (port 3000 was already in use).

### Access Your Website

Open your browser and go to:
```
http://localhost:3001
```

### Available Pages

- Home: http://localhost:3001/
- About: http://localhost:3001/about
- Services: http://localhost:3001/services
- Contact: http://localhost:3001/contact
- Chat: http://localhost:3001/chat

## If You Want to Use Port 3000

1. Stop the current dev server (press `Ctrl+C` in the terminal)
2. Kill the process using port 3000:
   ```powershell
   taskkill /PID 19540 /F
   ```
3. Restart the dev server:
   ```powershell
   cd ai-it-website
   cmd /c npm run dev
   ```

## Server Commands

- **Start dev server:** `cmd /c npm run dev`
- **Stop server:** Press `Ctrl+C`
- **Build for production:** `cmd /c npm run build`

## Troubleshooting

If the website doesn't load:
1. Check the terminal for error messages
2. Make sure the server shows "Ready" message
3. Try refreshing the browser (Ctrl+F5)
4. Check browser console (F12) for errors

