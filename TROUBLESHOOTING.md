# Portfolio Troubleshooting Guide

## 🔧 Fix Next.js Build Errors

### **Error:** `EINVAL: invalid argument, readlink`
This happens when Next.js cache gets corrupted.

### **Quick Fix:**
**Double-click:** `clean-and-start.bat`

### **Manual Fix:**
If the script doesn't work, run these commands in PowerShell:

```powershell
# 1. Clean Next.js cache
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue

# 2. Clean node modules cache
Remove-Item -Recurse -Force node_modules\.cache -ErrorAction SilentlyContinue

# 3. Reinstall dependencies
npm install

# 4. Start development server
npm run dev
```

### **Alternative Commands (CMD):**
```cmd
# Clean cache
rmdir /s /q .next
rmdir /s /q node_modules\.cache

# Reinstall and start
npm install
npm run dev
```

## 🖼️ Image Setup

### **Copy Your Images Manually:**
If automatic copying fails:

1. **Profile Photo:**
   - Copy: `C:\Users\salon\OneDrive\Pictures\saloni-profile.jpg`
   - To: `public\saloni-profile.jpg`

2. **Lawgic Screenshot:**
   - Copy: `C:\Users\salon\OneDrive\Pictures\Screenshot 2025-08-15 212533.jpg`
   - To: `public\project-lawgic.jpg`

3. **Pharovest Screenshot:**
   - Copy: `C:\Users\salon\OneDrive\Pictures\pharovest 2025-08-15 213255.jpg`
   - To: `public\projects\finvest.png`

## 🚀 Expected Result

After running `clean-and-start.bat`, you should see:
- ✅ No build errors
- ✅ Portfolio loads at http://localhost:3000
- ✅ Your images display properly
- ✅ All projects show with screenshots

## 📞 If Still Having Issues

1. **Check file paths** - Make sure your images exist at the specified locations
2. **Run as Administrator** - Right-click script and "Run as administrator"
3. **Check permissions** - Ensure you can write to the project folder
4. **Restart computer** - Sometimes helps with file system issues