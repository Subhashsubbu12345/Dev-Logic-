# Troubleshooting Guide

## Server Running on Different Port

If you see "Port 3000 is in use, trying 3001 instead", the server is running on **port 3001**.

### Solution 1: Use the Correct Port
Open your browser and go to:
- **http://localhost:3001** (not 3000)

### Solution 2: Free Port 3000
If you want to use port 3000, find and stop the process using it:

**In PowerShell:**
```powershell
# Find what's using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with the number from above)
taskkill /PID <PID> /F
```

Then restart the dev server:
```powershell
cd ai-it-website
cmd /c npm run dev
```

## Server Not Responding

1. **Check if server is running:**
   - Look for "Ready" message in terminal
   - Check for any error messages

2. **Try restarting the server:**
   - Press `Ctrl+C` to stop
   - Run `cmd /c npm run dev` again

3. **Clear Next.js cache:**
   ```powershell
   cd ai-it-website
   Remove-Item -Recurse -Force .next
   cmd /c npm run dev
   ```

4. **Check browser console:**
   - Open browser DevTools (F12)
   - Check Console tab for errors
   - Check Network tab for failed requests

## Common Issues

### "Cannot GET /"
- Make sure you're accessing the root URL: `http://localhost:3001/`
- Check that `src/app/page.tsx` exists

### White Screen or No Styles
- Check that Tailwind CSS is configured correctly
- Verify `src/app/globals.css` exists and imports Tailwind

### TypeScript Errors
- Run: `cmd /c npm run build` to see all errors
- Check `tsconfig.json` is configured correctly

