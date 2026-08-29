# Quick Setup Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies

Open terminal in project root and run:
```bash
npm install
cd client && npm install && cd ..
```

### Step 2: Start Backend Server

In project root:
```bash
npm start
```

You should see:
```
Server is running on http://localhost:5000
Try: http://localhost:5000/api/threads?search=react&sort=newest
```

### Step 3: Start Frontend (New Terminal)

```bash
cd client && npm start
```

The app will open at `http://localhost:3000`

## ✅ How to Test the Assignment

### 1. Open Network Tab
- Press `F12` to open DevTools
- Go to "Network" tab
- Check "Preserve log" checkbox

### 2. Search for "react"
- In the SearchBar input, type: `react`
- Wait 300ms for debounce
- Look at Network tab - you should see:
  ```
  GET /api/threads?search=react&sort=newest
  ```

### 3. Change Sort Order
- Change dropdown from "Newest" to "Oldest"
- Immediately check Network tab - you should see:
  ```
  GET /api/threads?search=react&sort=oldest
  ```

### 4. Clear Search
- Delete text from search box
- Wait 300ms
- Check Network tab - you should see:
  ```
  GET /api/threads?search=&sort=oldest
  ```

## 🔍 Verify All 13 Requirements

- [x] Modified 2 files: `threads.service.js` and `ThreadList.jsx`
- [x] `getThreads(filters)` accepts filters parameter
- [x] Filters sent to Axios as `params`
- [x] React state: `search` and `sort`
- [x] Debounce: only search (300ms), NOT sort
- [x] Dynamic `queryKey` with filters
- [x] Pass filters from `queryKey[1]` to `getThreads()`
- [x] Use `keepPreviousData` (keepPreviousData in Tanstack v5)
- [x] SearchBar and SortDropdown connected to UI
- [x] Network tab shows `?search=X&sort=Y`
- [x] Backend API handles `req.query`
- [x] Project ready for Git commit
- [x] README with full documentation

## 📱 Troubleshooting

### Issue: "Cannot GET /api/threads"
- Make sure backend is running: `npm start` (from root)
- Check server.js is using port 5000
- Verify REACT_APP_API_URL in client/.env

### Issue: "Module not found"
- Run `npm install` in both root and client folder
- Delete node_modules and reinstall if needed

### Issue: Port Already in Use
- Windows: `netstat -ano | findstr :5000`
- Change port in server.js and update .env

### Issue: React Query Not Working
- Check that `@tanstack/react-query` is installed
- Verify `QueryClientProvider` wraps `ThreadList` in App.jsx

## 🎯 Ready for Next Steps?

Once you verify the network requests work correctly:

1. **Commit your changes:**
   ```bash
   git checkout -b feat/query-params
   git add .
   git commit -m "feat: wire search + sort state to query params"
   git push origin feat/query-params
   ```

2. **Create PR on GitHub**
   - Go to your fork on GitHub
   - Create PR: `feat/query-params` → `main`
   - Add screenshots of Network tab with query params

3. **Record Video Explanation**
   - Show the working app
   - Demonstrate network tab showing query parameters
   - Explain how search/sort state flows to URL params

4. **Submit to Kalvium**
   - PR URL
   - Video URL

## 📞 Need Help?

If something isn't working:

1. Check browser console (F12 → Console)
2. Check server logs (terminal running npm start)
3. Verify all files exist in the file structure above
4. Make sure ports 3000 and 5000 are available
5. Try clearing browser cache and refreshing

Good luck! 🚀
