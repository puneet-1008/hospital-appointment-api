const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data for threads
const mockThreads = [
  {
    id: 1,
    title: "React Hooks Best Practices",
    description: "Discussion about using React hooks effectively in production applications",
    author: "John Doe",
    createdAt: new Date("2024-08-20"),
    views: 145
  },
  {
    id: 2,
    title: "Understanding Query Parameters",
    description: "Learn how to handle query parameters in Express and React",
    author: "Jane Smith",
    createdAt: new Date("2024-08-19"),
    views: 89
  },
  {
    id: 3,
    title: "Database Optimization Tips",
    description: "Tips and tricks for optimizing database queries for better performance",
    author: "Mike Johnson",
    createdAt: new Date("2024-08-18"),
    views: 234
  },
  {
    id: 4,
    title: "API Design Patterns",
    description: "Common API design patterns and best practices",
    author: "Sarah Williams",
    createdAt: new Date("2024-08-17"),
    views: 167
  },
  {
    id: 5,
    title: "State Management with Redux",
    description: "Deep dive into Redux and modern state management solutions",
    author: "Tom Brown",
    createdAt: new Date("2024-08-16"),
    views: 198
  },
  {
    id: 6,
    title: "REST API Security",
    description: "Securing your REST APIs with authentication and authorization",
    author: "Emily Davis",
    createdAt: new Date("2024-08-15"),
    views: 312
  }
];

/**
 * GET /api/threads
 * Query parameters:
 *   - search: Search term to filter threads by title or description
 *   - sort: Sort order (newest, oldest, popular, leastPopular)
 */
app.get("/api/threads", (req, res) => {
  const { search = "", sort = "newest" } = req.query;

  let filteredThreads = [...mockThreads];

  // Apply search filter
  if (search.trim()) {
    const searchLower = search.toLowerCase();
    filteredThreads = filteredThreads.filter(
      (thread) =>
        thread.title.toLowerCase().includes(searchLower) ||
        thread.description.toLowerCase().includes(searchLower) ||
        thread.author.toLowerCase().includes(searchLower)
    );
  }

  // Apply sorting
  switch (sort) {
    case "oldest":
      filteredThreads.sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
      );
      break;
    case "popular":
      filteredThreads.sort((a, b) => b.views - a.views);
      break;
    case "leastPopular":
      filteredThreads.sort((a, b) => a.views - b.views);
      break;
    case "newest":
    default:
      filteredThreads.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      break;
  }

  res.json(filteredThreads);
});

/**
 * GET /api/threads/:id
 * Get a single thread by ID
 */
app.get("/api/threads/:id", (req, res) => {
  const { id } = req.params;
  const thread = mockThreads.find((t) => t.id === parseInt(id));

  if (!thread) {
    return res.status(404).json({ error: "Thread not found" });
  }

  res.json(thread);
});

/**
 * POST /api/threads
 * Create a new thread (for future implementation)
 */
app.post("/api/threads", (req, res) => {
  const { title, description, author } = req.body;

  if (!title || !description || !author) {
    return res.status(400).json({
      error: "Missing required fields: title, description, author"
    });
  }

  const newThread = {
    id: mockThreads.length + 1,
    title,
    description,
    author,
    createdAt: new Date(),
    views: 0
  };

  mockThreads.push(newThread);
  res.status(201).json(newThread);
});

/**
 * PUT /api/threads/:id
 * Update a thread (for future implementation)
 */
app.put("/api/threads/:id", (req, res) => {
  const { id } = req.params;
  const thread = mockThreads.find((t) => t.id === parseInt(id));

  if (!thread) {
    return res.status(404).json({ error: "Thread not found" });
  }

  Object.assign(thread, req.body);
  res.json(thread);
});

/**
 * DELETE /api/threads/:id
 * Delete a thread (for future implementation)
 */
app.delete("/api/threads/:id", (req, res) => {
  const { id } = req.params;
  const index = mockThreads.findIndex((t) => t.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ error: "Thread not found" });
  }

  const deletedThread = mockThreads.splice(index, 1);
  res.json(deletedThread[0]);
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Try: http://localhost:${PORT}/api/threads?search=react&sort=newest`);
});
