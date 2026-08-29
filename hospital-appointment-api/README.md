# Hospital Appointment API - Query Parameters & Filtering

This project demonstrates implementing query parameters and filtering in a full-stack React + Express application. The key concept is understanding how data flows through the five layers:

```
Search/Sort state → queryKey → queryFn → Axios params → Express req.query
```

## 📋 Project Structure

```
hospital-appointment-api/
├── server.js                          # Express backend
├── package.json                       # Root dependencies
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── apiClient.js          # Axios instance
│   │   ├── services/
│   │   │   └── threads.service.js    # getThreads(filters)
│   │   ├── hooks/
│   │   │   └── useDebounce.js        # Debounce hook
│   │   ├── components/
│   │   │   ├── ThreadList.jsx        # Main component with state
│   │   │   ├── SearchBar.jsx         # Search input
│   │   │   ├── SortDropdown.jsx      # Sort selector
│   │   │   ├── ThreadList.css
│   │   │   ├── SearchBar.css
│   │   │   └── SortDropdown.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.jsx
│   │   └── index.css
│   ├── package.json
│   └── .env
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### 1. Install Root Dependencies
```bash
npm install
```

### 2. Install Client Dependencies
```bash
cd client
npm install
```

### 3. Start the Backend Server
```bash
# From root directory
npm start
# or
node server.js
```
The server will run on `http://localhost:5000`

### 4. Start the Client (in another terminal)
```bash
cd client
npm start
```
The client will run on `http://localhost:3000`

## 🔍 Key Implementation Details

### 1. **ThreadList.jsx** - Main Component
```jsx
const [search, setSearch] = useState("");
const [sort, setSort] = useState("newest");
const debouncedSearch = useDebounce(search, 300);  // Debounce search only!

const { data } = useQuery({
  queryKey: ["threads", { search: debouncedSearch, sort }],  // Dynamic key
  queryFn: ({ queryKey }) => getThreads(queryKey[1]),        // Pass filters
  placeholderData: keepPreviousData                          // Smooth transitions
});
```

### 2. **threads.service.js** - Service Layer
```jsx
export const getThreads = async (filters = {}) => {
  const response = await apiClient.get("/api/threads", {
    params: filters  // Send as query parameters
  });
  return response.data;
};
```

### 3. **server.js** - Backend API
```javascript
app.get("/api/threads", (req, res) => {
  const { search = "", sort = "newest" } = req.query;  // Extract from URL
  // Apply filters...
  res.json(filteredThreads);
});
```

## ✅ Testing the Implementation

### 1. Open Network Tab
- Open DevTools (F12) → Network tab
- Keep the filter running

### 2. Search for "react"
- Type "react" in the search box
- You should see: `GET /api/threads?search=react&sort=newest`
- Results update after 300ms debounce

### 3. Change Sort Order
- Change sort dropdown to "oldest"
- You should see: `GET /api/threads?search=react&sort=oldest`
- New request fires immediately (no debounce on sort)

### 4. Verify Caching
- The `queryKey` changes trigger new fetches
- `keepPreviousData` shows old data while fetching new data

## 📚 How Data Flows

```
┌─────────────────────────────────────────────────────────────┐
│ User Types "react" in SearchBar                             │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ React State: search = "react"                               │
│ useDebounce returns: debouncedSearch = "react" (after 300ms)│
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ queryKey Changes: ["threads", {search: "react", sort: ...}] │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ React Query triggers queryFn                                │
│ Calls: getThreads({search: "react", sort: "newest"})        │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ Axios Sends:                                                │
│ GET /api/threads?search=react&sort=newest                   │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ Express Backend:                                            │
│ req.query = {search: "react", sort: "newest"}               │
│ Filters threads accordingly                                 │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ Response with filtered threads                              │
└─────────────────────────────────────────────────────────────┘
```

## 🎯 Assignment Checklist

- ✅ Modified 2 main files (threads.service.js, ThreadList.jsx)
- ✅ `getThreads(filters)` accepts and passes filters as params
- ✅ React state for search and sort
- ✅ Debounce only search (300ms)
- ✅ Dynamic queryKey with filters
- ✅ Pass filters from queryKey to getThreads()
- ✅ Use keepPreviousData for smooth UX
- ✅ Connect UI with SearchBar and SortDropdown
- ✅ Verify network requests show query parameters
- ✅ Backend API handles req.query correctly

## 📝 Next Steps (Git & Submission)

### 1. Initialize Git (if not already done)
```bash
git init
git add .
git commit -m "initial commit: hospital appointment api setup"
```

### 2. Create Feature Branch
```bash
git checkout -b feat/query-params
```

### 3. Make Changes & Commit
```bash
git add .
git commit -m "feat: wire search + sort state to query params"
```

### 4. Push to Remote
```bash
git push origin feat/query-params
```

### 5. Create Pull Request
- Go to your GitHub fork
- Create PR from `feat/query-params` → `main`
- Add screenshots showing:
  - Network tab with query parameters
  - Search results with `?search=X&sort=Y` in the URL

### 6. Kalvium Submission
You will need to submit:
- ✅ GitHub PR URL (your fork, not original repository)
- ✅ Public video explanation URL

## 🛠️ Troubleshooting

### Port Already in Use
```bash
# If port 5000 is busy, change in server.js
PORT=5001 node server.js

# Update .env in client folder
REACT_APP_API_URL=http://localhost:5001
```

### CORS Issues
Make sure `cors` is enabled in server.js:
```javascript
app.use(cors());
```

### Debounce Not Working
Check that you're using `debouncedSearch` in queryKey, not `search`:
```jsx
// ❌ Wrong - no debounce effect
queryKey: ["threads", { search: search, sort }]

// ✅ Correct - debounced search
queryKey: ["threads", { search: debouncedSearch, sort }]
```

## 📚 Resources

- [React Query Documentation](https://tanstack.com/query/latest)
- [React Hooks](https://react.dev/reference/react)
- [Express Query Parameters](https://expressjs.com/en/api/request.html#req.query)
- [Axios Request Config](https://axios-http.com/docs/config)

## 🏥 About the Assignment

This assignment focuses on teaching the critical skill of **connecting frontend state to backend queries through URL parameters**. This is a fundamental pattern in web development that ensures:

1. **Bookmarkable Results** - Users can share URLs with filters
2. **Browser History** - Back/forward buttons work correctly
3. **Caching** - React Query caches based on query parameters
4. **SEO** - Query parameters help with search engine indexing
5. **Real-time Sync** - Multiple tabs stay in sync via URL

Master this pattern, and you'll understand 80% of modern web application architecture!

---

**Happy coding! 🎉**
