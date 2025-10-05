// Simple auth store without external dependencies.
// Provides: isAuthenticated, isLoading, and helper methods to simulate auth state.
// You can replace this later with a real auth implementation (Supabase, Firebase, etc.).

let state = {
  isAuthenticated: false,
  isLoading: true,
};

const listeners = new Set();
let initialized = false;

function setState(partial) {
  state = { ...state, ...partial };
  listeners.forEach((l) => l(state));
}

function initializeAuth() {
  if (initialized) return;
  initialized = true;
  // Simulate async auth bootstrap (e.g., reading token from storage)
  setTimeout(() => {
    // Change this logic to reflect actual token/session presence
    setState({ isLoading: false, isAuthenticated: false });
  }, 1200);
}

export function login() {
  setState({ isAuthenticated: true });
}

export function logout() {
  setState({ isAuthenticated: false });
}

export default function useAuthStore() {
  if (!initialized) initializeAuth();
  return useStore();
}

function useStore() {
  const subscribe = (callback) => {
    listeners.add(callback);
    return () => listeners.delete(callback);
  };
  // Minimal custom hook using React without extra deps
  const React = require("react");
  const [snapshot, setSnapshot] = React.useState(state);
  React.useEffect(() => subscribe(setSnapshot), []);
  return snapshot;
}
