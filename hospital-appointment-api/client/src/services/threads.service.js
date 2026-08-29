import apiClient from "../api/apiClient";

/**
 * Fetch threads with optional filters (search, sort, etc.)
 * @param {Object} filters - Query filters object
 * @param {string} filters.search - Search term
 * @param {string} filters.sort - Sort order (newest, oldest, etc.)
 * @returns {Promise<Array>} Array of thread objects
 */
export const getThreads = async (filters = {}) => {
  try {
    // Send filters as query parameters to the backend
    const response = await apiClient.get("/api/threads", {
      params: filters
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching threads:", error);
    throw error;
  }
};

/**
 * Get a single thread by ID
 * @param {string} threadId - Thread ID
 * @returns {Promise<Object>} Thread object
 */
export const getThreadById = async (threadId) => {
  try {
    const response = await apiClient.get(`/api/threads/${threadId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching thread:", error);
    throw error;
  }
};

/**
 * Create a new thread
 * @param {Object} threadData - Thread data
 * @returns {Promise<Object>} Created thread object
 */
export const createThread = async (threadData) => {
  try {
    const response = await apiClient.post("/api/threads", threadData);
    return response.data;
  } catch (error) {
    console.error("Error creating thread:", error);
    throw error;
  }
};

/**
 * Update an existing thread
 * @param {string} threadId - Thread ID
 * @param {Object} updateData - Data to update
 * @returns {Promise<Object>} Updated thread object
 */
export const updateThread = async (threadId, updateData) => {
  try {
    const response = await apiClient.put(`/api/threads/${threadId}`, updateData);
    return response.data;
  } catch (error) {
    console.error("Error updating thread:", error);
    throw error;
  }
};

/**
 * Delete a thread
 * @param {string} threadId - Thread ID
 * @returns {Promise<void>}
 */
export const deleteThread = async (threadId) => {
  try {
    await apiClient.delete(`/api/threads/${threadId}`);
  } catch (error) {
    console.error("Error deleting thread:", error);
    throw error;
  }
};
