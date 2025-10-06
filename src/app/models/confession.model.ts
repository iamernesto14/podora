export interface Confession {
  id?: number;
  message: string;
  category: string;
  emotion: string;
  is_approved?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ConfessionResponse {
  message: string;
  confession: Confession;
}

// Optional: Handle error responses from the server
export interface ErrorResponse {
  error: string;          // e.g. "The message field is required."
}