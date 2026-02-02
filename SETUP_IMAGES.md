# Setup Your Portfolio Images

## 📸 Copy Your Images to Portfolio

### **Step 1: Copy Profile Photo**
Copy your profile photo from:
```
C:/Users/salon/OneDrive/Pictures/saloni.jpg
```
To:
```
public/saloni-profile.jpg
```

### **Step 2: Copy Project Screenshots**
Copy your screenshots to the project folder:

**For Pharovest:**
```
From: C:/Users/salon/OneDrive/Pictures/Screenshots 1/Screenshot 2025-08-15 212604.png
To: public/projects/finvest.png
```

**For Lawgic:**
```
From: C:/Users/salon/OneDrive/Pictures/Screenshots 1/Screenshot 2025-08-15 213255.png
To: public/project-lawgic.jpg
```

## 🖥️ **Windows Commands to Copy Files:**

### **Open Command Prompt in your portfolio folder, then run:**

```cmd
# Copy profile photo
copy "C:\Users\salon\OneDrive\Pictures\saloni.jpg" "public\saloni-profile.jpg"

# Create projects folder if it doesn't exist
mkdir public\projects

# Copy Pharovest screenshot
copy "C:\Users\salon\OneDrive\Pictures\Screenshots 1\Screenshot 2025-08-15 212604.png" "public\projects\finvest.png"

# Copy Lawgic screenshot
copy "C:\Users\salon\OneDrive\Pictures\Screenshots 1\Screenshot 2025-08-15 213255.png" "public\project-lawgic.jpg"
```

## 📁 **Final File Structure:**
```
public/
├── saloni-profile.jpg          ← Your profile photo
├── project-lawgic.jpg          ← Lawgic screenshot
├── project-nukkad.jpg          ← (Add Nukkad screenshot later)
└── projects/
    └── finvest.png             ← Pharovest screenshot
```

## 🚀 **After Copying Images:**
1. Run: `npm run dev`
2. Open: http://localhost:3000
3. Your images will appear in the portfolio!

## ✅ **What You'll See:**
- **Hero Section**: Your profile photo in a professional circle
- **About Section**: Your portrait alongside your description
- **Projects Section**: Real screenshots of Lawgic and Pharovest