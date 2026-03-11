import { http } from "./http";

function toMessage(data, status) {
  if (data && typeof data === "object") {
    if (typeof data.error === "string" && data.error.trim()) return data.error;
    if (typeof data.message === "string" && data.message.trim()) return data.message;
  }
  return `Request failed (${status})`;
}

async function ok(responsePromise) {
  const res = await responsePromise;
  if (res.status >= 400) throw new Error(toMessage(res.data, res.status));
  return res.data;
}

export async function getSystemStatus() {
  return ok(http.get("/system-status"));
}

export async function getAlerts() {
  return ok(http.get("/api/alerts"));
}

export async function deleteAlert(alertId) {
  if (!alertId) throw new Error("Missing alert id");
  return ok(http.delete(`/api/alerts/${alertId}`));
}

export async function recoverAlert(alertId) {
  if (!alertId) throw new Error("Missing alert id");
  return ok(http.post(`/api/alerts/${alertId}/recover`));
}

export async function unrecoverAlert(alertId) {
  if (!alertId) throw new Error("Missing alert id");
  return ok(http.post(`/api/alerts/${alertId}/unrecover`));
}

export async function uploadImage(file) {
  const formData = new FormData();
  formData.append("file", file);
  return ok(http.post("/image-upload", formData));
}

export async function uploadVideo(file) {
  const formData = new FormData();
  formData.append("file", file);
  return ok(http.post("/video-upload", formData));
}

export async function liveCameraAction(payload) {
  return ok(
    http.post("/live-camera", payload, {
      headers: { "Content-Type": "application/json" },
    }),
  );
}
