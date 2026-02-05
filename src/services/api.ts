// import axios from "axios";
// import type { AuthUser } from "@/types/auth";
// import ls from "localstorage-slim";

// const API_BASE_URL =
//   import.meta.env.VITE_API_BASE_URL || "https://api.yournews.com/v1";

// export interface LoginCredentials {
//   username: string;
//   password: string;
// }

// export interface RegisterData {
//   username: string;
//   email: string;
//   password: string;
//   confirm_password: string;
//   role: string;
// }

// export interface LoginResponse {
//   user: AuthUser;
//   access_token: string;
//   message?: string;
// }

// export interface RegisterResponse {
//   user: AuthUser;
//   access_token: string;
//   message?: string;
// }

// // Create axios instance with base config
// const authApi = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// authApi.interceptors.request.use((config) => {
//   const token = ls.get("access_token", { decrypt: true })
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`
//   }
//   return config
// })

// // Add response interceptor for error handling
// authApi.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     // if (error.response?.status === 401) {
//     //   // Token expired or invalid
//     //   // localStorage.removeItem("access_token");
//     //   // localStorage.removeItem("user");
//     //   // window.location.href = "/login";
//     // }
//     return Promise.reject(error);
//   },
// );

// export const authApiService = {
//   // Login user
//   // async login(credentials: LoginCredentials): Promise<LoginResponse> {
//   //   const response = await authApi.post('/auth/login/', credentials)
//   //   return response.data
//   // },
//   async login(credentials: LoginCredentials): Promise<LoginResponse> {
//     const response = await authApi.post("/auth/login/", credentials);
//     return response.data;
//   },

//   // Register new user
//   async register(
//     userData: Omit<RegisterData, "confirmPassword">,
//   ): Promise<RegisterResponse> {
//     const response = await authApi.post("/auth/register/", userData);
//     return response.data;
//   },

//   // Get current user profile
//   async getCurrentUser(): Promise<{ user: AuthUser }> {
//     const response = await authApi.get("/user/");
//     return response.data;
//   },

//   // Update user profile
//   async updateProfile(
//     userId: number,
//     userData: Partial<AuthUser>,
//   ): Promise<AuthUser> {
//     const response = await authApi.put(`/auth/users/${userId}/`, userData);
//     return response.data;
//   },

//   // Change password
//   async changePassword(data: {
//     current_password: string;
//     new_password: string;
//     confirm_password: string;
//   }): Promise<{ message: string }> {
//     const response = await authApi.post("/auth/change-password/", data);
//     return response.data;
//   },

//   // Logout (optional - if your backend has logout endpoint)
//   async logout(): Promise<void> {
//     await authApi.post("/auth/logout/");
//   },

//   // Verify token (optional)
//   async verifyToken(token: string): Promise<{ valid: boolean }> {
//     const response = await authApi.post("/auth/verify/", { token });
//     return response.data;
//   },
//   // new listing
//   async newsListing(): Promise <any>{
//     const response = await axios.get()
//   }
// };

import axios from "axios";
import type { AuthUser } from "@/types/auth";
import ls from "localstorage-slim";
import type { A } from "vue-router/dist/router-CWoNjPRp.mjs";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.yournews.com/v1";

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  confirm_password: string;
  role: string;
}

export interface LoginResponse {
  user: AuthUser;
  access_token: string;
  message?: string;
}

export interface RegisterResponse {
  user: AuthUser;
  access_token: string;
  message?: string;
}

// Create axios instance with base config
const authApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Create a separate public API client without auth interceptor
const publicApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth interceptor ONLY to authApi
authApi.interceptors.request.use((config) => {
  const token = ls.get("access_token", { decrypt: true });
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor for error handling (optional for both)
authApi.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  },
);

publicApi.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  },
);

export const authApiService = {
  // Login user
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await authApi.post("/auth/login/", credentials);
    return response.data;
  },

  // Register new user
  async register(
    userData: Omit<RegisterData, "confirmPassword">,
  ): Promise<RegisterResponse> {
    const response = await authApi.post("/auth/register/", userData);
    return response.data;
  },

  // Get current user profile
  async getCurrentUser(): Promise<{ user: AuthUser }> {
    const response = await authApi.get("/user/");
    return response.data;
  },

  // Update user profile
  async updateProfile(
    userId: number,
    userData: Partial<AuthUser>,
  ): Promise<AuthUser> {
    const response = await authApi.put(`/auth/users/${userId}/`, userData);
    return response.data;
  },

  // Change password
  async changePassword(data: {
    current_password: string;
    new_password: string;
    confirm_password: string;
  }): Promise<{ message: string }> {
    const response = await authApi.post("/auth/change-password/", data);
    return response.data;
  },

  // Logout
  async logout(): Promise<void> {
    await authApi.post("/auth/logout/");
  },

  // Verify token
  async verifyToken(token: string): Promise<{ valid: boolean }> {
    const response = await authApi.post("/auth/verify/", { token });
    return response.data;
  },
  async like(id: any, payload: any): Promise<any> {
    const response = await authApi.post(`/post/${id}/react/`, payload);
    return response.data;
  },
  async dislike(id: any, payload: any): Promise<any> {
    const response = await authApi.post(`/post/${id}/react/`, payload);
    return response.data;
  },
  async comment(id: any, payload: any): Promise<any> {
    const response = await authApi.post(`/post/${id}/comments/`, payload);
    return response.data;
  },
  async comment_react(id: any, payload: any): Promise<any> {
    const response = await authApi.post(`/post/${id}/comment_react/`, payload);
    return response.data;
  },
  async fav_list(): Promise<any> {
    const response = await authApi.get('/post/my_favorites/')
    return response.data
  },
  async fav_add_remove(id:any): Promise<any> {
    const response = await authApi.post(`/post/${id}/favorite/`)
    return response.data
  },
  async add_post(payload:any): Promise<any> {
    const response = await authApi.post(`/post/`,payload)
    return response.data
  },
  async update_post(id:any, payload:any): Promise<any> {
    const response = await authApi.put(`/post/${id}/`,payload)
    return response.data
  },
  // Dashboard api
   async dashboard_list(): Promise<any> {
    const response = await authApi.get('/dashboard/news/')
    return response.data
  },
   async dashboard_comments(): Promise<any> {
    const response = await authApi.get('/dashboard/comments/')
    return response.data
  },
   async dashboard_activity(): Promise<any> {
    const response = await authApi.get('/dashboard/recent-activity/')
    return response.data
  },

};

// Create a separate service for public APIs
export const publicApiService = {
  // News listing (no auth required)
  async newsListing(): Promise<any> {
    const response = await publicApi.get("/post/");
    return response.data;
  },

  // Add other public endpoints here
  async getNewsById(id: string | number): Promise<any> {
    const response = await publicApi.get(`/post/${id}/`);
    return response.data;
  },

  async getCategories(): Promise<any> {
    const response = await publicApi.get("/categories/");
    return response.data;
  },
  async getCategoryArticles(categoryName:any): Promise<any> {
    const response = await publicApi.get(`/post/category/${categoryName}/`);
    return response.data;
  },
};
