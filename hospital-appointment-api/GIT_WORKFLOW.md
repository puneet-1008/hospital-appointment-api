# Git Workflow Guide - Query Parameters Assignment

## Step-by-Step Git Instructions

### 1️⃣ Initialize Repository (First Time Only)

If you haven't initialized git yet:

```bash
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

### 2️⃣ Add Remote (First Time Only)

If you have a GitHub repository:

```bash
git remote add origin https://github.com/YOUR_USERNAME/hospital-appointment-api.git
```

Verify it's added:
```bash
git remote -v
```

### 3️⃣ Create Feature Branch

```bash
git checkout -b feat/query-params
```

Verify branch was created:
```bash
git branch
```

### 4️⃣ Add All Changes

```bash
git add .
```

View what will be committed:
```bash
git status
```

### 5️⃣ Commit Changes

```bash
git commit -m "feat: wire search + sort state to query params"
```

### 6️⃣ Push to Remote

```bash
git push origin feat/query-params
```

### 7️⃣ Create Pull Request on GitHub

1. Go to your repository on GitHub.com
2. You should see a "Compare & pull request" button for `feat/query-params`
3. Click it
4. Add PR Title: `feat: wire search + sort state to query params`
5. Add PR Description (see template below)
6. Click "Create Pull Request"

## 📝 PR Description Template

Copy and paste this into your PR description:

```
## Description
This PR implements query parameters and filtering for the Hospital Appointment API.

## Changes Made
- ✅ Modified `client/src/services/threads.service.js` to accept and send filters as params
- ✅ Modified `client/src/components/ThreadList.jsx` with search/sort state and React Query
- ✅ Created `useDebounce` hook for 300ms debounce on search only
- ✅ Created SearchBar and SortDropdown components
- ✅ Backend API correctly handles `req.query` parameters

## How to Test
1. Start backend: `npm start` (from root)
2. Start frontend: `cd client && npm start`
3. Open DevTools Network tab
4. Type "react" in search → see `?search=react&sort=newest`
5. Change sort → see `?search=react&sort=oldest` (immediate, no debounce)

## Screenshots

### Network Tab with Query Parameters
[Add screenshot showing GET /api/threads?search=react&sort=newest]

### UI with Filters
[Add screenshot showing search box and sort dropdown working]

## Checklist
- [x] 2 main files modified as required
- [x] getThreads() accepts filters as parameter
- [x] Filters sent to Axios as params
- [x] Dynamic queryKey with search and sort
- [x] Debounce applied only to search (300ms)
- [x] keepPreviousData used for smooth UX
- [x] Network requests show query parameters correctly
- [x] Code is tested and working
```

## 🔄 Common Git Commands

### Check Current Branch
```bash
git branch
```

### See Commit History
```bash
git log --oneline
```

### Undo Last Commit (Keep Changes)
```bash
git reset --soft HEAD~1
git add .
git commit -m "new message"
```

### Undo Last Commit (Discard Changes)
```bash
git reset --hard HEAD~1
```

### Update Branch from Main
```bash
git fetch origin
git rebase origin/main
```

### Switch Back to Main Branch
```bash
git checkout main
```

### Delete Local Branch
```bash
git branch -d feat/query-params
```

## ✅ Before Submitting

Make sure:
- [ ] You're on the `feat/query-params` branch
- [ ] All changes are committed: `git status` shows clean working directory
- [ ] Changes are pushed: `git push origin feat/query-params`
- [ ] PR is created on GitHub (your fork, NOT original repository)
- [ ] PR description includes network tab screenshot
- [ ] You can see query parameters in Network tab: `?search=X&sort=Y`

## 🚀 Submission Checklist

For Kalvium, you need to submit:

1. **GitHub PR URL**
   - Format: `https://github.com/YOUR_USERNAME/hospital-appointment-api/pull/1`
   - Make sure it's on YOUR fork, not the original repository
   - Base branch: `main`
   - Compare branch: `feat/query-params`

2. **Video Explanation URL**
   - Record yourself demonstrating the working app
   - Show: search working with debounce, sort changing immediately
   - Show: Network tab with query parameters changing
   - Show: Backend receiving the filters
   - Upload to YouTube, Google Drive (public), or similar

## 📌 Important Notes

- ⚠️ **Do NOT commit node_modules** - it's in .gitignore
- ⚠️ **Do NOT commit .env** - it's in .gitignore
- ✅ **Do commit package.json and package-lock.json** - needed for reproducibility
- ✅ **Do commit all source files** - .js, .jsx, .css, .html
- ✅ **Do commit README and documentation** - helps reviewers understand

## 🎓 What This Teaches

By completing this Git workflow, you're learning:
- Feature branch development (industry standard)
- Atomic commits with clear messages
- Pull requests and code review process
- Version control best practices

This is how professional teams collaborate! 🚀

---

**Questions?** Check the README.md for more context about the implementation.
