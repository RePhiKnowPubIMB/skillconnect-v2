# 🔥 Firebase Setup Guide for SkillConnect

## Step-by-Step Instructions

### 1️⃣ Create Firebase Project

1. Go to https://console.firebase.google.com/
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: **SkillConnect**
4. Click **Continue**
5. (Optional) Enable Google Analytics → Click **Continue**
6. Select Analytics account or create new one → Click **Create project**
7. Wait for project to be created → Click **Continue**

---

### 2️⃣ Enable Authentication

1. In Firebase Console, click **Authentication** in the left sidebar
2. Click **Get started**
3. Click on **Sign-in method** tab
4. Enable **Email/Password**:
   - Click on "Email/Password"
   - Toggle **Enable** to ON
   - Click **Save**

5. Enable **Google Sign-in**:
   - Click on "Google"
   - Toggle **Enable** to ON
   - Enter support email (your email)
   - Click **Save**

---

### 3️⃣ Enable Firestore Database

1. In Firebase Console, click **Firestore Database** in the left sidebar
2. Click **Create database**
3. Choose **Start in test mode** (for development)
4. Click **Next**
5. Select Cloud Firestore location (choose closest to you, e.g., `asia-south1`)
6. Click **Enable**
7. Wait for database to be created

---

### 4️⃣ Configure Authorized Domains

1. In Firebase Console, go to **Authentication**
2. Click **Settings** tab
3. Scroll to **Authorized domains** section
4. You should see `localhost` already there
5. If not, click **Add domain** and add:
   - `localhost`
   - `127.0.0.1` (optional)

---

### 5️⃣ Get Firebase Configuration

1. In Firebase Console, click the **⚙️ Settings** icon (top left, next to "Project Overview")
2. Click **Project settings**
3. Scroll down to **Your apps** section
4. Click the **</>** (Web) icon to add a web app
5. Enter app nickname: **SkillConnect Web**
6. Check **"Also set up Firebase Hosting"** (optional)
7. Click **Register app**

8. You'll see your Firebase configuration object:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "skillconnect-xxxxx.firebaseapp.com",
  projectId: "skillconnect-xxxxx",
  storageBucket: "skillconnect-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456",
  measurementId: "G-XXXXXXXXXX"
};
```

9. **Copy these values** (you'll need them next)

---

### 6️⃣ Add Configuration to .env.local

1. Open `/home/chunu/Downloads/code/.env.local` in your editor

2. Replace the placeholder values with your actual Firebase config:

```env
# Replace these with YOUR values from Firebase Console:
VITE_FIREBASE_API_KEY=AIzaSy...                          # Your actual API key
VITE_FIREBASE_AUTH_DOMAIN=skillconnect-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=skillconnect-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=skillconnect-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

# Keep this as is (backend API)
VITE_API_URL=http://localhost:5000/api
```

3. **Save the file**

---

### 7️⃣ Test Your Setup

#### Start Backend (Terminal 1):
```bash
cd /home/chunu/Downloads/code/server
node src/index.js
```

**Expected output:**
```
✅ Server is running on port 5000
📍 API endpoint: http://localhost:5000/api
🔌 Socket.IO ready for real-time connections
✅ MongoDB connected successfully
📊 Database: skillconnect
```

#### Start Frontend (Terminal 2):
```bash
cd /home/chunu/Downloads/code
npm run dev
```

**Expected output:**
```
  VITE v7.x.x  ready in XXX ms
  ➜  Local:   http://localhost:5173/
```

#### Open in Browser:
1. Go to http://localhost:5173/
2. Click "Sign Up" or "Sign In"
3. You should see the Firebase Auth UI
4. Try signing up with email/password or Google
5. Check browser console for any errors

---

## 🐛 Troubleshooting

### Error: "Firebase App not initialized"
- Check that `.env.local` exists and has all variables
- Make sure variable names start with `VITE_` (required for Vite)
- Restart the dev server: `Ctrl+C` then `npm run dev`

### Error: "Invalid API key"
- Double-check you copied the correct API key from Firebase Console
- Make sure there are no extra spaces or quotes around the value

### Error: "auth/unauthorized-domain"
- Go to Firebase Console → Authentication → Settings → Authorized domains
- Make sure `localhost` is in the list
- Add it if missing

### Google Sign-in Not Working
- Verify Google provider is enabled in Firebase Console
- Make sure you entered a support email
- Check browser console for specific error messages

### Can't Connect to Backend
- Make sure MongoDB is running: `sudo systemctl status mongod`
- Make sure backend server is running on port 5000
- Check `VITE_API_URL` in `.env.local` is correct

---

## 📋 Checklist

Before running your app, make sure:

- [ ] Firebase project created
- [ ] Email/Password authentication enabled
- [ ] Google authentication enabled
- [ ] Firestore database created (test mode)
- [ ] `localhost` in authorized domains
- [ ] Web app registered in Firebase
- [ ] All Firebase config values copied to `.env.local`
- [ ] MongoDB is running
- [ ] Backend server started
- [ ] Frontend dev server started

---

## 🎯 What You Should Have Now

1. **Firebase Console**: 
   - Project: SkillConnect
   - Auth: Email + Google enabled
   - Firestore: Database in test mode

2. **Local Files**:
   - `.env.local` with all Firebase config
   - Backend running on port 5000
   - Frontend running on port 5173

3. **Databases**:
   - MongoDB running with `skillconnect` database
   - Firestore ready for use

---

## 🚀 Next Steps

Once everything is working:
1. Test sign up with email
2. Test sign in with Google
3. Check that users are created in both:
   - Firebase Authentication (Firebase Console)
   - MongoDB database (your backend)

---

## 💡 Pro Tips

- Keep Firebase Console open in one tab for quick access
- Use browser DevTools (F12) to check for console errors
- Check Network tab to see API requests
- MongoDB Compass is useful for viewing database visually
- Firebase Auth users and MongoDB users are separate (by design)

---

**Need help?** Check `README.md` or `QUICKSTART.md` for more info!
