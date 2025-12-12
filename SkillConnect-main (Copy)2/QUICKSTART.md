# 🚀 SkillConnect Quick Start Guide

## ⚡ One-Command Setup

```bash
# Run the automated setup script
./setup.sh
```

## 📋 Manual Setup (Alternative)

### Step 1: Install Dependencies
```bash
# Frontend
npm install

# Backend
cd server && npm install && cd ..
```

### Step 2: Configure Environment

**Frontend** - Create `.env.local`:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_API_URL=http://localhost:5000/api
```

**Backend** - Create `server/.env`:
```env
PORT=5000
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

### Step 3: Firebase Setup
1. Go to https://console.firebase.google.com/
2. Create project → Enable Auth (Email + Google) → Enable Firestore
3. Copy config to `.env.local`

### Step 4: Run Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## 🌐 Access Points

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/health

## 🧪 Quick Test

```bash
# Test backend
curl http://localhost:5000/health

# Test sign up
curl -X POST http://localhost:5000/api/auth/sign-up \
  -H "Content-Type: application/json" \
  -d '{"email":"test@sust.edu","password":"test123","name":"Test User","role":"learner"}'
```

## 📂 Key Files to Know

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app with all routes |
| `src/firebase/config.js` | Firebase initialization |
| `server/src/index.js` | Backend entry point |
| `.env.local` | Frontend environment variables |
| `server/.env` | Backend environment variables |

## 🎨 Available Scripts

```bash
# Frontend
npm run dev          # Start dev server (port 5173)
npm run build        # Build for production
npm run preview      # Preview production build

# Backend
cd server
npm run dev          # Start server (port 5000)
npm start            # Production mode
```

## 🐛 Common Issues

### Port Already in Use
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Firebase Auth Not Working
- Check `.env.local` has all Firebase keys
- Verify auth providers enabled in Firebase Console
- Ensure `localhost` is in authorized domains

### Module Not Found Errors
```bash
# Clear caches and reinstall
rm -rf node_modules package-lock.json
npm install

cd server
rm -rf node_modules package-lock.json
npm install
```

## 📱 Tech Stack Summary

**Frontend**: React 18 + Vite + Tailwind CSS + Firebase + Socket.IO  
**Backend**: Express + Socket.IO + JWT + bcrypt  
**Database**: Firestore (Firebase)

## 👨‍💻 Team Roles

- **Robin** (2022331003): Frontend & UX
- **Saim** (2022331007): Backend & Database
- **Saif** (2022331043): Testing & Deployment

---

**Need help?** Check `README.md` for detailed documentation.
