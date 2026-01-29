import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { AuthUser, UserRole, LoginPayload, RegisterPayload, AuthResponse, ApiError } from "@/types/auth";
import ls from "localstorage-slim";
import { authApiService } from "@/services/api";
import router from "@/router";
import Toast from "@/components/Toast";

// Configure localstorage-slim globally
ls.config.encrypt = true;
ls.config.ttl = 7 * 24 * 60 * 60 * 1000;

export const useAuthStore = defineStore("auth", () => {
  // -------------------
  // State
  // -------------------
  const user = ref<AuthUser | null>(ls.get("user", { decrypt: true }));
  const token = ref<string | null>(ls.get("token", { decrypt: true }));
  const isLoading = ref<boolean>(false);
  const error = ref<string | null>(null);
  const profile = ref<AuthUser | null>(null);

  // -------------------
  // Getters
  // -------------------
  const isAuthenticated = computed(() => !!token.value && !!user.value);
  const currentUser = computed(() => user.value);
  const authError = computed(() => error.value);

  // -------------------
  // Actions
  // -------------------

   const login = async (username: string, password: string) => {
    isLoading.value = true;
    error.value = null;

    try {
      const credentials = { username, password };
      const response = await authApiService.login(credentials);
      // Destructure with the correct property name from API
      const { user: userData, access_token ,message} = response;
      user.value = userData;
      token.value = access_token;
      profile.value = userData;
      Toast.fire({ icon: "success", title: message });
      // Store in local storage with key 'token' (not 'access_token')
      ls?.set("access_token", access_token, {
        encrypt: true,
      });

      ls?.set("user", userData, {
        encrypt: true,
      });

      return { success: true, user: userData };
    } catch (err: any) {
      error.value =
        err.response?.data?.message || err.message || "Login failed";
      return {
        success: false,
        error: error.value,
        message: error.value,
      };
    } finally {
      isLoading.value = false;
    }
  };

  const register = async (payload: RegisterPayload): Promise<{ success: boolean; user?: AuthUser; error?: string }> => {
    isLoading.value = true;
    error.value = null;

    try {
      if (payload.password !== payload.confirm_password) {
        throw new Error("Passwords do not match");
      }

      const response: AuthResponse = await authApiService.register(payload);

      user.value = response.user;
      token.value = response.access_token;
      // @ts-ignore
      Toast.fire({ icon: "success", title: response.message });

      // ls.set("token", token.value, { encrypt: true });
      // ls.set("user", user.value, { encrypt: true });

      return { success: true, user: response.user };
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || "Registration failed";
      error.value = msg;
      return { success: false, error: msg };
    } finally {
      isLoading.value = false;
    }
  };

  const logout = (): void => {
    user.value = null;
    token.value = null;
    error.value = null;
    profile.value = null;

    ls.remove("user");
    ls.remove("access_token");
    Toast.fire({ icon: "success", title: 'Logout' });
    router.replace("/");
  };

  const checkAuth = (): boolean => {
    const storedToken = ls.get("access_token", { decrypt: true }) as string | null;
    const storedUser = ls.get("user", { decrypt: true }) as AuthUser | null;

    if (storedToken && storedUser) {
      token.value = storedToken;
      user.value = storedUser;
      profile.value = storedUser;
      return true;
    }

    return false;
  };

  const fetchCurrentUser = async (): Promise<{ success: boolean; user?: AuthUser; error?: string }> => {
    if (!token.value) {
      return { success: false, error: "No token found" };
    }

    try {
      const response: { user: AuthUser } = await authApiService.getCurrentUser();
      // @ts-ignore
      user.value = response.results[0];
      // console.log('users',response.results[0])
      // ls.set("user", user.value, { encrypt: true });
      // @ts-ignore
      return { success: true, user: response.results[0] };
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || "Failed to fetch user";
      error.value = msg;

      if (err.response?.status === 401) logout();

      return { success: false, error: msg };
    }
  };

  const updateUserProfile = async (updatedData: Partial<AuthUser>): Promise<{ success: boolean; user?: AuthUser; error?: string }> => {
    if (!user.value) return { success: false, error: "No user logged in" };

    try {
      const updatedUser: AuthUser = await authApiService.updateProfile(user.value.id, updatedData);
      user.value = { ...user.value, ...updatedUser };
      profile.value = { ...profile.value, ...updatedUser };
      ls.set("user", user.value, { encrypt: true });
      return { success: true, user: user.value };
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || "Failed to update profile";
      error.value = msg;
      return { success: false, error: msg };
    }
  };

  const clearError = (): void => {
    error.value = null;
  };

  // Initialize auth state
  checkAuth();

  return {
    // State
    profile,
    user,
    token,
    isLoading,
    error,

    // Getters
    isAuthenticated,
    currentUser,
    authError,

    // Actions
    login,
    register,
    logout,
    checkAuth,
    fetchCurrentUser,
    updateUserProfile,
    clearError,
  };
});
