# 🎯 Firebase Config - Copy/Paste Reference

## What You'll See in Firebase Console

When you register your web app, Firebase will show you this:

```javascript
// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "skillconnect-12345.firebaseapp.com",
  projectId: "skillconnect-12345",
  storageBucket: "skillconnect-12345.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abc123def456",
  measurementId: "G-ABC123XYZ"
};
```

## How to Map It to .env.local

Open `.env.local` and fill it like this:

```env
# Copy from Firebase Console → paste here ↓

VITE_FIREBASE_API_KEY=AIzaSyBXXXXXXXXXXXXXXXXXXXXXXXXXXXX
# ↑ Copy the value after "apiKey:"

VITE_FIREBASE_AUTH_DOMAIN=skillconnect-12345.firebaseapp.com
# ↑ Copy the value after "authDomain:"

VITE_FIREBASE_PROJECT_ID=skillconnect-12345
# ↑ Copy the value after "projectId:"

VITE_FIREBASE_STORAGE_BUCKET=skillconnect-12345.appspot.com
# ↑ Copy the value after "storageBucket:"

VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
# ↑ Copy the value after "messagingSenderId:"

VITE_FIREBASE_APP_ID=1:123456789012:web:abc123def456
# ↑ Copy the value after "appId:"

VITE_FIREBASE_MEASUREMENT_ID=G-ABC123XYZ
# ↑ Copy the value after "measurementId:"

# Keep this line as is:
VITE_API_URL=http://localhost:5000/api
```

## ⚠️ Important Rules

1. **NO quotes** around the values in `.env.local`
   - ✅ Correct: `VITE_FIREBASE_API_KEY=AIzaSy...`
   - ❌ Wrong: `VITE_FIREBASE_API_KEY="AIzaSy..."`

2. **NO spaces** around the equals sign
   - ✅ Correct: `VITE_FIREBASE_API_KEY=AIzaSy...`
   - ❌ Wrong: `VITE_FIREBASE_API_KEY = AIzaSy...`

3. **Must start with `VITE_`** (Vite requirement)
   - ✅ Correct: `VITE_FIREBASE_API_KEY`
   - ❌ Wrong: `FIREBASE_API_KEY`

4. **One variable per line**

5. **Save the file** after editing!

## 🧪 Quick Test

After saving `.env.local`, restart your dev server:

```bash
# Stop current server (Ctrl+C in terminal)
# Then restart:
npm run dev
```

Open browser console (F12) and check:
- You should NOT see any Firebase initialization errors
- Auth UI should load when you click Sign Up/Sign In

## 📍 Where to Find Each Value in Firebase Console

| Value | Where to Find |
|-------|---------------|
| API Key | Project Settings → General → Your apps → Web app config |
| Auth Domain | Same place, usually `your-project-id.firebaseapp.com` |
| Project ID | Top of Firebase Console, or Project Settings |
| Storage Bucket | Same as Auth Domain but ends with `.appspot.com` |
| Messaging Sender ID | Project Settings → General → Your apps |
| App ID | Project Settings → General → Your apps |
| Measurement ID | Only if Analytics enabled, starts with `G-` |

## 🎯 Complete Example

Here's a complete `.env.local` with fake values (replace with yours):

```env
VITE_FIREBASE_API_KEY=AIzaSyC1xBnT4Y8p9Kw2Lm3Vn5Rq7Sx9Tz0Uw1Ab
VITE_FIREBASE_AUTH_DOMAIN=skillconnect-abc123.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=skillconnect-abc123
VITE_FIREBASE_STORAGE_BUCKET=skillconnect-abc123.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=987654321098
VITE_FIREBASE_APP_ID=1:987654321098:web:a1b2c3d4e5f6g7h8
VITE_FIREBASE_MEASUREMENT_ID=G-XYZ123ABC
VITE_API_URL=http://localhost:5000/api
```

---

**Done?** Run `./start.sh` to verify everything works! 🚀
