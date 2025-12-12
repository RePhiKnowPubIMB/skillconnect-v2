// Use Vite env variable instead of Next.js
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api"

let authToken = null

export const setAuthToken = (token) => {
  authToken = token
  if (typeof window !== "undefined") {
    if (token) {
      localStorage.setItem("authToken", token)
    } else {
      localStorage.removeItem("authToken")
    }
  }
}

export const getAuthToken = () => {
  if (typeof window !== "undefined") {
    return authToken || localStorage.getItem("authToken")
  }
  return authToken
}

const apiCall = async (endpoint, method = "GET", body = null) => {
  const headers = {
    "Content-Type": "application/json",
  }

  const token = getAuthToken()
  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }

  const options = {
    method,
    headers,
  }

  if (body) {
    options.body = JSON.stringify(body)
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, options)

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.error || "API request failed")
  }

  return response.json()
}

export const authApi = {
  signUp: (email, password, name, role) =>
    apiCall("/auth/sign-up", "POST", {
      email,
      password,
      name,
      role,
    }),

  signIn: (email, password) =>
    apiCall("/auth/sign-in", "POST", { email, password }),
}

export const userApi = {
  getProfile: () => apiCall("/users/profile"),

  updateProfile: (data) => apiCall("/users/profile", "PUT", data),

  getTeachers: () => apiCall("/users/teachers"),

  getTeacher: (id) => apiCall(`/users/teachers/${id}`),

  getMyStudents: () => apiCall("/users/my-students"),
}

export const messageApi = {
  getConversations: () => apiCall("/messages/conversations"),

  getMessages: (conversationId) => apiCall(`/messages/conversations/${conversationId}`),

  sendMessage: (conversationId, recipientId, content) =>
    apiCall("/messages/send", "POST", { conversationId, recipientId, content }),

  markAsRead: (conversationId) => apiCall(`/messages/mark-read/${conversationId}`, "PUT"),
}

export const sessionApi = {
  getSessions: () => apiCall("/sessions"),

  createSession: (teacherId, date, duration, subject) =>
    apiCall("/sessions/create", "POST", { teacherId, date, duration, subject }),

  cancelSession: (sessionId) => apiCall(`/sessions/${sessionId}/cancel`, "PUT"),

  startSession: (sessionId) =>
    apiCall(`/sessions/${sessionId}/start`, "POST"),

  endSession: (sessionId) => apiCall(`/sessions/${sessionId}/end`, "POST"),
}
