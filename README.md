# Admin Analytics Dashboard (Demo)

**What this is**
A demo full-stack Admin Analytics Dashboard (React + Express + MongoDB/Mongoose) that demonstrates:
- User demographics (country-wise)
- CV analysis usage trends and average scores
- Feedback analytics (ratings, satisfaction)
- Paid vs Free users segmentation
- Top users leaderboard
- Career stage breakdown
- Role-based access (Admin only)

**How this demo is structured**
- `/backend` — Express server, Mongoose models, seed script
- `/frontend` — React app using `react-chartjs-2` (Chart.js) for visualizations

**Quick start (development)**
1. Ensure Node.js is installed.
2. (Optional but recommended) Start a MongoDB instance and set `MONGODB_URI` env var.
3. Backend:
   - `cd backend`
   - `npm install`
   - `node seed.js`   # seeds sample data into MongoDB (or skip to use in-memory fallback)
   - `npm start`     # starts server on port 5000
4. Frontend:
   - `cd frontend`
   - `npm install`
   - `npm start`     # starts React dev server on port 3000

If MongoDB is not available the backend serves the built-in sample analytics data (so frontend still works).

**Demo Admin credentials**
- email: `admin@example.com`
- password: `admin123`
(These are for demo only; JWT tokens are issued by backend.)

Files included: backend server, models, seed script, frontend React app with pages and components.

