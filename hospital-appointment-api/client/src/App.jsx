import React from "react";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import ThreadList from "./components/ThreadList";
import "./App.css";

// Create a client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="App">
        <ThreadList />
      </div>
    </QueryClientProvider>
  );
}

export default App;
