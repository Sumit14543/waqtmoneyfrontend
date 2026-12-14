const envApiUrl = import.meta.env.VITE_API_BASE_URL;

export const API_BASE_URL =
  envApiUrl && !envApiUrl.includes("localhost")
    ? envApiUrl
    : import.meta.env.PROD
      ? "https://api.waqtmoney.com/api"
      : (envApiUrl || "http://localhost:5000/api");


export const ACTIVE_LOAN_APPLICATION_MESSAGE = "Application already exists";

export interface CrmBlockedState {
  blocked: boolean;
  isRecentlyRejected: boolean;
  reason?: string;
  message: string;
  reapplyAfter?: string;
  reapplyAfterFormatted?: string;
  rejectedAt?: string;
  cooldownMonths?: number;
}

export const formatReapplyDate = (value: unknown): string => {
  const raw = String(value || "").trim();
  if (!raw) return "";
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const isCrmBlockedResponse = (
  data: Record<string, unknown> | null | undefined,
  status?: number
): boolean => {
  if (!data || typeof data !== "object") {
    return status === 409;
  }
  return Boolean(
    status === 409 ||
      data.blocked === true ||
      data.reason === "RECENTLY_REJECTED" ||
      data.exists === true
  );
};

export const extractCrmErrorState = (
  data: Record<string, unknown> | null | undefined,
  status?: number,
  fallback = "Unable to process request"
): CrmBlockedState | null => {
  if (!isCrmBlockedResponse(data, status)) return null;
  const record = (data && typeof data === "object" ? data : {}) as Record<string, unknown>;
  const rawMessage = String(record.message || "").trim();
  const reason = typeof record.reason === "string" ? record.reason : undefined;
  const reapplyAfter = typeof record.reapplyAfter === "string" ? record.reapplyAfter : undefined;
  const rejectedAt = typeof record.rejectedAt === "string" ? record.rejectedAt : undefined;
  const cooldownMonths =
    typeof record.cooldownMonths === "number" ? record.cooldownMonths : undefined;

  return {
    blocked: Boolean(record.blocked === true || reason === "RECENTLY_REJECTED" || record.exists === true || status === 409),
    isRecentlyRejected: reason === "RECENTLY_REJECTED",
    reason,
    message: rawMessage || fallback,
    reapplyAfter,
    reapplyAfterFormatted: formatReapplyDate(reapplyAfter),
    rejectedAt,
    cooldownMonths,
  };
};

export const normalizeApiMessage = (message: unknown, fallback = "Something went wrong") => {
  const text = String(message || "").trim();
  return text || fallback;
};

// In-Memory CSRF Token Cache
let cachedCsrfToken = "";

export const fetchCsrfToken = async () => {
  if (cachedCsrfToken) return cachedCsrfToken;
  try {
    const res = await fetch(`${API_BASE_URL}/csrf-token`);
    const data = await res.json();
    if (data.success && data.csrfToken) {
      cachedCsrfToken = data.csrfToken;
      return cachedCsrfToken;
    }
  } catch (e) {
    // Graceful fallback
  }
  return "";
};

export const getApiHeaders = (
  extraHeaders: Record<string, string> = {},
  options: { includeAdminToken?: boolean } = {}
) => {
  const headers: Record<string, string> = { ...extraHeaders };

  const id = sessionStorage.getItem("applicationId") || localStorage.getItem("applicationId");
  const phone = sessionStorage.getItem("applyPhone") || localStorage.getItem("applyPhone");
  const email = sessionStorage.getItem("applyEmail") || localStorage.getItem("applyEmail");
  const pan = sessionStorage.getItem("applyPan") || localStorage.getItem("applyPan");
  const token = sessionStorage.getItem("applicationUploadToken") || localStorage.getItem("applicationUploadToken");

  if (id) headers["X-Application-Id"] = id;
  if (phone) headers["X-Application-Mobile"] = phone;
  if (email) headers["X-Application-Email"] = email;
  if (pan) headers["X-Application-Pan"] = pan;
  if (token) headers["X-Application-Upload-Token"] = token;
  if (options.includeAdminToken) {
    const adminToken = localStorage.getItem("admin_token");
    if (adminToken) headers["Authorization"] = `Bearer ${adminToken}`;
  }
  if (cachedCsrfToken) headers["X-CSRF-Token"] = cachedCsrfToken;

  return headers;
};

export const getBlogImageUrl = (
  imgPath?: string,
  fallback = "/blog-assets/blog-1-personal-loan-guide.webp"
): string => {
  if (!imgPath || !imgPath.trim()) return fallback;
  const path = imgPath.trim();

  // Direct support for Base64 Data URLs and Blob URLs
  if (path.startsWith("data:") || path.startsWith("blob:")) {
    return path;
  }

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  if (path.startsWith("/uploads/") || path.startsWith("uploads/")) {
    const apiBase = API_BASE_URL.replace(/\/api\/?$/, "");
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `${apiBase}${cleanPath}`;
  }

  if (path.startsWith("/blog-assets/") || path.startsWith("blog-assets/")) {
    return path.startsWith("/") ? path : `/${path}`;
  }

  if (path.startsWith("/blog/")) {
    return path.replace(/^\/blog\//, "/blog-assets/");
  }

  return `/blog-assets/${path}`;
};

