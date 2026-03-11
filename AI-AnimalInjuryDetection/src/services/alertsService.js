import axios from "axios";

const baseURL = import.meta.env.VITE_ALERTS_SERVICE_URL || "";

const alertsHttp = axios.create({
  baseURL,
  timeout: 30_000,
  validateStatus: () => true,
});

function toMessage(data, status) {
  if (data && typeof data === "object") {
    if (typeof data.error === "string" && data.error.trim()) return data.error;
    if (typeof data.message === "string" && data.message.trim()) return data.message;
  }
  return `Request failed (${status})`;
}

async function ok(promise) {
  const res = await promise;
  if (res.status >= 400) throw new Error(toMessage(res.data, res.status));
  return res.data;
}

export function alertsServiceEnabled() {
  return Boolean(baseURL);
}

export async function storeAlertsBulk(alerts) {
  return ok(alertsHttp.post("/alerts/bulk", { alerts }));
}

export async function getRecentStoredAlerts(limit = 50) {
  return ok(alertsHttp.get("/alerts/recent", { params: { limit } }));
}

