import { API_BASE_URL } from "@/config/api";

export const getAdminToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("admin_token") || localStorage.getItem("adminToken");
};

export const getAdminUsername = (): string => {
  if (typeof window === "undefined") return "Waqt Admin";
  return localStorage.getItem("admin_username") || "Waqt Admin";
};

export const clearAdminSession = () => {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin_username");
    sessionStorage.removeItem("admin_token");
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("admin_username");
  } catch (err) {
    console.error("Error clearing admin session:", err);
  }
};

/**
 * Checks if a JWT token has expired based on its 'exp' claim.
 * Returns true if expired, false if valid or not a 3-part JWT.
 */
export const isTokenExpired = (token: string | null): boolean => {
  if (!token) return true;
  try {
    const parts = token.split(".");
    // If not a standard 3-part JWT, let the backend API validate it
    if (parts.length !== 3) return false;

    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    const decoded = JSON.parse(jsonPayload);

    if (typeof decoded.exp === "number") {
      // 5-second buffer to prevent edge-case race conditions
      return decoded.exp * 1000 <= Date.now() + 5000;
    }
    return false;
  } catch {
    // If decoding fails, token is malformed -> consider expired
    return true;
  }
};

/**
 * Checks if an error message indicates session or token expiration.
 */
export const isAuthErrorMessage = (msg: unknown): boolean => {
  const text = String(msg || "").toLowerCase();
  return (
    text.includes("token expired") ||
    text.includes("jwt expired") ||
    text.includes("session expired") ||
    text.includes("unauthorized") ||
    text.includes("invalid token") ||
    text.includes("token not found") ||
    text.includes("no token") ||
    text.includes("token verification failed") ||
    text.includes("access denied") ||
    text.includes("authentication failed")
  );
};

let isRedirecting = false;

/**
 * Handles admin session expiration: clears storage, notifies listeners, and redirects to /admin.
 */
export const handleAdminSessionExpired = (
  navigate?: (to: string, options?: any) => void,
  customMessage = "Your session has expired. Please log in again."
) => {
  clearAdminSession();

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("admin_session_expired", {
        detail: { message: customMessage },
      })
    );
  }

  if (isRedirecting) return;
  isRedirecting = true;
  setTimeout(() => {
    isRedirecting = false;
  }, 2000);

  if (navigate) {
    navigate("/admin", {
      replace: true,
      state: { expired: true, message: customMessage },
    });
  } else if (
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/admin") &&
    window.location.pathname !== "/admin"
  ) {
    window.location.href = "/admin";
  }
};

/**
 * Pings backend to check if the current session is still valid.
 */
export const verifyAdminSessionApi = async (
  navigate?: (to: string, options?: any) => void
): Promise<boolean> => {
  const token = getAdminToken();
  if (!token || isTokenExpired(token)) {
    handleAdminSessionExpired(navigate);
    return false;
  }

  try {
    const res = await fetch(`${API_BASE_URL}/admin/summary`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.status === 401 || res.status === 403) {
      handleAdminSessionExpired(navigate);
      return false;
    }

    const data = await res.json().catch(() => null);
    if (data && !data.success && isAuthErrorMessage(data.message)) {
      handleAdminSessionExpired(navigate, data.message);
      return false;
    }

    return true;
  } catch {
    // Network offline - don't kick user immediately if offline
    return true;
  }
};

let isInterceptorSetup = false;

/**
 * Global fetch interceptor to catch any 401 or 403 responses on admin requests.
 */
export const setupAdminAuthInterceptor = (navigate?: (to: string, options?: any) => void) => {
  if (typeof window === "undefined" || isInterceptorSetup) return;
  isInterceptorSetup = true;

  const originalFetch = window.fetch;
  window.fetch = async (...args) => {
    const response = await originalFetch(...args);
    try {
      const url =
        typeof args[0] === "string"
          ? args[0]
          : args[0] instanceof Request
          ? args[0].url
          : args[0].toString();

      // If request was to an admin endpoint
      if (url.includes("/admin")) {
        if (response.status === 401 || response.status === 403) {
          handleAdminSessionExpired(navigate, "Your session has expired. Please log in again.");
        }
      }
    } catch {
      // Ignore interceptor error
    }
    return response;
  };
};
