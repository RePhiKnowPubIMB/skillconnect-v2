# SkillConnect - Learn, Teach, Grow Together

## 🎓 Project Overview
**Course**: CSE-250, 2nd Year 2nd Semester  
**Department**: Computer Science and Engineering  
**University**: Shahjalal University of Science and Technology

SkillConnect is a community-driven skill-exchange platform connecting students and teachers for personalized learning experiences.

## 👥 Team Members
- **Robin Dey Rudro** (2022331003) - UX and Frontend Design
- **Md. Abdullah Al Saim** (2022331007) - Backend Development and Database Management
- **Md. Monowar Jahan Saif** (2022331043) - Deployment, Testing, and Integration

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18+ (Vite)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v6
- **Authentication**: Firebase v9+ (Email/Password & Google)
- **Real-time Chat**: Socket.IO Client
- **Video**: WebRTC
- **UI Icons**: React Icons
- **Animations**: Lottie React

### Backend
- **Runtime**: Node.js + Express
- **Database**: MongoDB (via Mongoose)
- **Real-time**: Socket.IO
- **Authentication**: JWT + bcrypt
- **API**: RESTful API with real MongoDB persistence

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ and npm/pnpm
- **MongoDB** (installed and running)
- Firebase account (for authentication and Firestore)
- Git

### 1️⃣ Clone & Install Dependencies

```bash
# Clone the repository
cd /home/chunu/Downloads/code

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 2️⃣ Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project: **SkillConnect**
3. **Enable Authentication**:
   - Go to Authentication → Sign-in method
   - Enable **Email/Password**
   - Enable **Google** (configure OAuth consent)
4. **Enable Firestore Database**:
   - Go to Firestore Database → Create database
   - Start in **test mode** (for development)
5. **Add Web App**:
   - Project Settings → General → Your apps
   - Click **</>** (Web) → Register app
   - Copy the Firebase config object
6. **Authorized Domains**:
   - Authentication → Settings → Authorized domains
   - Add `localhost` (should be there by default)

### 3️⃣ Environment Variables

#### Frontend `.env.local`
Create `.env.local` in the **root** directory:

```bash
# Copy from example
cp .env.example .env.local
```

Then edit `.env.local` and fill in your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=AIza...your_key
VITE_FIREBASE_AUTH_DOMAIN=skillconnect-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=skillconnect-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=skillconnect-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456:web:abcdef
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

# Backend API URL
VITE_API_URL=http://localhost:5000/api
```

#### Backend `.env`
Create `.env` in the **server** directory:

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=change_this_secret_in_production_to_something_secure
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://localhost:27017/skillconnect
```

**Important**: MongoDB must be running! Start it with:
```bash
sudo systemctl start mongod
# or check status
sudo systemctl status mongod
```

### 4️⃣ Run the Application

#### Terminal 1 - Backend Server
```bash
cd server
npm run dev
```

You should see:
```
✅ Server is running on port 5000
📍 API endpoint: http://localhost:5000/api
🔌 Socket.IO ready for real-time connections
```

#### Terminal 2 - Frontend Dev Server
```bash
# From project root
npm run dev
```

You should see:
```
  VITE v7.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Open http://localhost:5173/ in your browser.

---

## 📁 Project Structure

```
skillconnect/
├── src/                      # Frontend source (React + Vite)
│   ├── components/           # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── CourseCard.jsx
│   │   └── TeacherCard.jsx
│   ├── pages/                # Page components
│   │   ├── LandingPage.jsx
│   │   ├── SignUpPage.jsx
│   │   ├── SignInPage.jsx
│   │   ├── learner/          # Learner dashboard pages
│   │   ├── teacher/          # Teacher dashboard pages
│   │   └── shared/           # Shared pages (messages, video)
│   ├── firebase/
│   │   └── config.js         # Firebase initialization
│   ├── App.jsx               # Main app with routes
│   └── main.jsx              # Entry point
├── server/                   # Backend (Express + Socket.IO)
│   ├── src/
│   │   ├── routes/           # API routes
│   │   │   ├── auth.js       # Sign up, sign in
│   │   │   ├── users.js      # User profiles
│   │   │   ├── messages.js   # Chat messages
│   │   │   └── sessions.js   # Video sessions
│   │   ├── middleware/       # Auth and error handling
│   │   └── index.js          # Server entry + Socket.IO
│   └── package.json
├── lib/                      # Utility libraries
│   ├── utils.js              # cn() for classnames
│   ├── api-client.js         # API wrapper
│   └── hooks/
│       └── useAuth.js        # Auth hook
├── public/                   # Static assets
├── .env.example              # Frontend env template
├── .env.local                # Frontend env (gitignored)
├── package.json              # Frontend dependencies
├── vite.config.js            # Vite config
├── tailwind.config.js        # Tailwind config
└── README.md                 # This file
```

---

## 🔥 Key Features Implemented

### ✅ Converted to JavaScript
- All TypeScript files (`.ts`, `.tsx`) converted to JavaScript (`.js`, `.jsx`)
- Removed type annotations and interfaces
- Updated all imports to use `.js` extensions for ES modules

### ✅ Backend API
- **Authentication**: Sign up, sign in with JWT
- **User Management**: Profile CRUD, teacher/learner roles
- **Messages**: Real-time chat with Socket.IO
- **Sessions**: Video session scheduling and management
- **Mock Database**: In-memory storage (replace with MongoDB/Firestore in production)

### ✅ Frontend
- **Firebase Auth**: Email/Password and Google sign-in
- **React Router**: 32-page sitemap routing (see `src/App.jsx`)
- **Tailwind CSS**: Utility-first styling with custom theme
- **Socket.IO Client**: Ready for real-time messaging
- **WebRTC**: Infrastructure for video calls

---

## 🎨 Design System

### Color Palette (Tailwind Classes)
- **Primary (Trust)**: `bg-blue-600`, `text-blue-600`
- **Accent (Growth)**: `bg-teal-500`, `text-teal-500`
- **Background**: `bg-white`, `bg-gray-50`, `bg-gray-100`
- **Text**: `text-gray-900`, `text-gray-700`, `text-gray-500`

### Inspiration
- **Coursera**: E-learning structure
- **Upwork**: Professional profiles and freelancer flows
- **Fiverr**: Gig-based service pages

---

## 🧪 Testing the Setup

### Test Backend API
```bash
# Health check
curl http://localhost:5000/health

# Sign up a user
curl -X POST http://localhost:5000/api/auth/sign-up \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123","name":"Test User","role":"learner"}'
```

### Test Frontend
1. Open http://localhost:5173/
2. Click "Sign Up" → test Firebase auth UI
3. Navigate to different pages via navbar

---

## 📝 32-Page Sitemap

### Public & Auth (9 pages)
- P-01: Landing Page (`/`)
- P-02: Sign Up (`/signup`)
- P-03: Role Selection (`/role-selection`)
- P-04: Teacher Onboarding (`/teacher-onboarding`)
- P-05: Learner Onboarding (`/learner-onboarding`)
- P-06: Sign In (`/signin`)
- P-07: Forgot Password (`/forgot-password`)
- P-08: About Us (`/about`)
- P-09: Help Center (`/help`)

### Learner Pages (10 pages)
- L-01: Dashboard (`/dashboard/learn`)
- L-02: Browse (`/browse`)
- L-03: Course Detail (`/course/:id`)
- L-04: Teacher Profile (`/teacher/:id`)
- L-05: Checkout (`/checkout`)
- L-06: Order Confirmation (`/order-confirmation`)
- L-07: My Learning (`/dashboard/learn/courses`)
- L-08: Classroom (`/dashboard/learn/classroom`)
- L-09: My Schedule (`/dashboard/learn/schedule`)
- L-10: Leave Review (modal component)

### Teacher Pages (7 pages)
- T-01: Dashboard (`/dashboard/teach`)
- T-02: My Services (`/dashboard/teach/services`)
- T-03: Create Service (`/dashboard/teach/services/new`)
- T-04: Order Management (`/dashboard/teach/orders`)
- T-05: Earnings (`/dashboard/teach/earnings`)
- T-06: Manage Availability (`/dashboard/teach/schedule`)
- T-07: Batch Management (`/dashboard/teach/batches`)

### Shared Modules (6 pages)
- S-01: Messaging (`/messages`)
- S-02: Live Video Class (`/video/:sessionId`)
- S-03: Profile Settings (`/settings/profile`)
- S-04: Account Settings (`/settings/account`)
- S-05: Notification Settings (`/settings/notifications`)
- S-06: Community Feed (`/community`)

---

## 🚧 Next Steps

### Phase 1 - Immediate (Now to Week 3)
- [x] Convert all TypeScript to JavaScript
- [x] Setup Firebase authentication
- [x] Setup Express + Socket.IO backend
- [ ] Implement P-01 Landing Page (Navbar, Hero, Footer)
- [ ] Implement authentication pages (P-02 to P-07)

### Phase 2 - Core Features (Week 4-6)
- [ ] Build learner pages (L-01 to L-10)
- [ ] Build teacher pages (T-01 to T-07)
- [ ] Integrate Socket.IO real-time chat (S-01)
- [ ] Implement WebRTC video (S-02)

### Phase 3 - Polish (Week 7-8)
- [ ] Add settings pages (S-03 to S-05)
- [ ] Community feed (S-06)
- [ ] Replace mock backend with MongoDB or Firestore
- [ ] Add unit and integration tests
- [ ] Optimize performance and bundle size

### Phase 4 - Deployment (Week 9)
- [ ] Deploy backend to Heroku/Railway/Render
- [ ] Deploy frontend to Vercel/Netlify
- [ ] Setup production Firebase environment
- [ ] Configure environment variables for production
- [ ] Final testing and bug fixes

---

## 🐛 Troubleshooting

### Frontend won't start
- Check `.env.local` exists and has all Firebase keys
- Run `npm install` again
- Clear Vite cache: `rm -rf node_modules/.vite`

### Backend won't start
- Check `server/.env` exists
- Run `cd server && npm install`
- Ensure port 5000 is not in use: `lsof -ti:5000 | xargs kill -9` (macOS/Linux)

### Firebase errors
- Verify all auth providers are enabled in Firebase Console
- Check that `localhost` is in authorized domains
- Ensure Firebase config keys are correct in `.env.local`

### Socket.IO not connecting
- Ensure backend is running on port 5000
- Check CORS settings in `server/src/index.js`
- Verify `VITE_API_URL` in frontend `.env.local`

---

## 📚 Resources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Socket.IO Documentation](https://socket.io/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [WebRTC MDN Guide](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API)

---

## 📄 License

This is an academic project for CSE-250 at SUST.

---

**Built with ❤️ by Team SkillConnect**
