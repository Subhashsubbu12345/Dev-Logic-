# Running Commands in PowerShell

Due to PowerShell execution policy restrictions, use `cmd /c` before npm commands:

## Install Dependencies
```powershell
cmd /c npm install
```

## Run Development Server
```powershell
cmd /c npm run dev
```

## Build for Production
```powershell
cmd /c npm run build
```

## Start Production Server
```powershell
cmd /c npm start
```

## Alternative: Use Command Prompt (cmd.exe)
You can also open Command Prompt (cmd.exe) instead of PowerShell and run npm commands directly:
```cmd
cd ai-it-website
npm install
npm run dev
```

