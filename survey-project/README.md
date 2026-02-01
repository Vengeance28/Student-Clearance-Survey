# Student Clearance System Survey
**Multimedia University of Kenya — Final Year Research Project**

A live, deployable online survey for collecting student feedback on the university clearance process. Responses are stored in Firebase Firestore and accessible from the Firebase Console.

---

## Project Structure

```
mmu-student-clearance-survey/
├── public/
│   └── index.html              ← HTML shell
├── src/
│   ├── index.js                ← React entry point
│   ├── App.js                  ← Main app: UI, logic, Firebase submission
│   ├── firebase.js             ← Firebase initialisation (reads .env)
│   └── surveyData.js           ← All 20 questions & 5 sections (data only)
├── .env                        ← Your Firebase keys (NEVER commit this)
├── .env.example                ← Template showing which keys are needed
├── .gitignore                  ← Excludes .env and node_modules
├── package.json                ← Dependencies
└── README.md                   ← This file
```

---

## Step 1 — Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/YOUR_USERNAME/mmu-student-clearance-survey.git
cd mmu-student-clearance-survey
```

---

## Step 2 — Install Dependencies

```bash
npm install
```

This downloads React, Firebase, and everything else the project needs.

---

## Step 3 — Set Up Firebase

### 3a. Create a Firebase Project

1. Go to **https://console.firebase.google.com**
2. Click **Create a project**
3. Give it a name, e.g. `mmu-clearance-survey`
4. Disable Google Analytics when prompted (not needed)
5. Click **Create project**

### 3b. Enable Firestore Database

1. In the left sidebar, click **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (fine for development — we'll lock it down later)
4. Select a region (choose one closest to Kenya, e.g. `europe-west1`)
5. Click **Enable**

### 3c. Register a Web App & Get Your Config Keys

1. On the Firebase project homepage, click the **`</>`** (Web) icon under "Add app"
2. Give the app a nickname, e.g. `survey-web`
3. **Do NOT check "Set up Firebase Hosting"** — we use Vercel instead
4. Click **Register app**
5. Firebase will show you a config snippet like this:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "mmu-clearance-survey.firebaseapp.com",
  projectId: "mmu-clearance-survey",
  storageBucket: "mmu-clearance-survey.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123..."
};
```

6. **Copy each value** — you'll paste them into `.env` in the next step
7. Click **Continue to console**

### 3d. Create Your `.env` File

In the root of your project, create a file called `.env` (no `.example` — just `.env`):

```
REACT_APP_FIREBASE_API_KEY=AIza...
REACT_APP_FIREBASE_AUTH_DOMAIN=mmu-clearance-survey.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=mmu-clearance-survey
REACT_APP_FIREBASE_STORAGE_BUCKET=mmu-clearance-survey.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=1:123456789:web:abc123...
```

Replace each value with the actual values from Firebase. **Never share this file or push it to GitHub.**

---

## Step 4 — Run Locally

```bash
npm start
```

Open **http://localhost:3000** in your browser. Fill in the survey and submit — then check your Firebase Console under Firestore Database to see the response saved in the `surveyResponses` collection.

---

## Step 5 — Deploy to Vercel

### 5a. Push to GitHub

```bash
git add .
git commit -m "Initial commit — MMU Student Clearance Survey"
git push origin main
```

### 5b. Deploy on Vercel

1. Go to **https://vercel.com** and log in with your GitHub account
2. Click **New Project**
3. Select your `mmu-student-clearance-survey` repository
4. Click **Import**
5. Leave all settings as default — Vercel auto-detects React
6. **Before clicking Deploy**, click **Environment Variables** and add each one from your `.env` file:

| Key | Value |
|-----|-------|
| REACT_APP_FIREBASE_API_KEY | (paste your value) |
| REACT_APP_FIREBASE_AUTH_DOMAIN | (paste your value) |
| REACT_APP_FIREBASE_PROJECT_ID | (paste your value) |
| REACT_APP_FIREBASE_STORAGE_BUCKET | (paste your value) |
| REACT_APP_FIREBASE_MESSAGING_SENDER_ID | (paste your value) |
| REACT_APP_FIREBASE_APP_ID | (paste your value) |

7. Click **Deploy**
8. Vercel will give you a live URL like `https://mmu-student-clearance-survey.vercel.app`

**That's it — your survey is live.**

---

## Step 6 — Secure Firebase (Before Sharing the Link)

Right now Firestore is in **test mode**, which means anyone can read or delete data. Lock it down:

1. Go to Firebase Console → **Firestore Database** → **Rules**
2. Replace the existing rules with:

```
rules_version = '2';
service cloud.firestore.com {
  match /databases/(default)/documents {
    match /surveyResponses/{docId} {
      // Anyone can add a new response
      allow create: true;
      // Only you can read or delete (via the Firebase Console)
      allow read, update, delete: false;
    }
  }
}
```

3. Click **Publish**

Now students can submit responses, but only you can view them in the Firebase Console.

---

## How to View Responses

1. Go to **https://console.firebase.google.com**
2. Select your project
3. Click **Firestore Database** in the left sidebar
4. Click the **surveyResponses** collection
5. Each document is one student's full response, with a `submittedAt` timestamp

To export all responses to a spreadsheet, you can use the Firebase CLI or manually copy the data.

---

## Tech Stack

| Tool | Role |
|------|------|
| React 18 | Frontend framework |
| Firebase Firestore | Cloud database (stores responses) |
| Vercel | Hosting & deployment |
| GitHub | Version control |

---

## What's in the Survey

| Section | Focus | Questions |
|---------|-------|-----------|
| A | Background | Student ID, Faculty, Year, Clearance reason |
| B | Experience | Duration, Satisfaction, Departments involved |
| C | System & Process | Tracking, Clarity, Notifications, Physical visits, Downtime |
| D | Challenges | Problems experienced, Worst frustration, Consequences, Longest delay |
| E | Improvements | Desired features, Key change, Rating, Open comments |

**Total: 20 questions across 5 sections.**
