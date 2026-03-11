import { useEffect, useMemo, useRef, useState } from "react";
import Badge from "../components/Badge";
import Card from "../components/Card";
import PageLayout from "../components/PageLayout";
import Spinner from "../components/Spinner";
import RevealOnScroll from "../components/RevealOnScroll";
import { uploadImage } from "../services/api";
import { alertsServiceEnabled, storeAlertsBulk } from "../services/alertsService";

export default function ImageUpload() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!file) return undefined;
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    if (!result) return;
    if (typeof window !== "undefined" && typeof window.initResultMap === "function") {
      window.initResultMap();
    }
  }, [result]);

  const alertsAll = useMemo(() => (Array.isArray(result?.alerts) ? result.alerts : []), [result]);

  const injuryDetections = useMemo(() => {
    const detections = Array.isArray(result?.detections) ? result.detections : [];
    return detections.filter((d) => d && typeof d.injury_probability === "number" && d.injury_probability >= 0.75);
  }, [result]);

  const highRiskAlerts = useMemo(
    () =>
      alertsAll.filter(
        (a) =>
          (typeof a?.injury_probability === "number" && a.injury_probability >= 0.75) ||
          ["medium", "high", "critical"].includes(a?.severity),
      ),
    [alertsAll],
  );

  async function onSubmit(e) {
    e.preventDefault();
    if (!file) return;
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const data = await uploadImage(file);
      if (data?.error) setError(data.error);
      else {
        setResult(data);
        if (alertsServiceEnabled() && Array.isArray(data?.alerts) && data.alerts.length > 0) {
          storeAlertsBulk(data.alerts).catch(() => {});
        }
      }
    } catch (err) {
      setError(err?.message || "Error uploading image");
    } finally {
      setLoading(false);
    }
  }

  const annotatedSrc = result?.annotated_image_data_url
    ? result.annotated_image_data_url
    : result?.annotated_image
      ? `/static/annotated/${result.annotated_image}`
      : "";

  const showAlertBanner = highRiskAlerts.length > 0 || injuryDetections.length > 0;
  const maxProb = injuryDetections.length ? Math.max(...injuryDetections.map((d) => d?.injury_probability || 0)) : 0;

  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll direction="up">
          <h1 className="text-3xl font-bold text-slate-900">Image Upload & Analysis</h1>
        </RevealOnScroll>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <RevealOnScroll direction="left" delay={60}>
            <Card title="Upload Image" icon="⬆️">
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Select Image File</label>
                <input
                  ref={inputRef}
                  type="file"
                  className="mt-1 block w-full text-sm"
                  accept="image/*"
                  required
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </div>

              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const dropped = e.dataTransfer.files?.[0];
                  if (dropped) setFile(dropped);
                }}
                className="w-full border-2 border-dashed border-emerald-400 bg-emerald-50/50 rounded-2xl p-8 text-center hover:bg-emerald-50 transition"
              >
                <div className="text-4xl">☁️</div>
                <p className="mt-2 text-slate-700">Drag and drop image here or click to browse</p>
                <p className="mt-1 text-xs text-slate-500">Supported: JPG, JPEG, PNG, BMP, WEBP</p>
              </button>

              {previewUrl ? (
                <div className="rounded-2xl overflow-hidden border border-slate-200">
                  <img src={previewUrl} alt="Preview" className="w-full object-contain bg-white" />
                </div>
              ) : null}

              <button
                type="submit"
                disabled={!file || loading}
                className="w-full bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm hover:bg-emerald-700 hover:shadow-md transition disabled:opacity-60"
              >
                Analyze Image
              </button>
            </form>
            </Card>
          </RevealOnScroll>

          <RevealOnScroll direction="right" delay={90}>
            <Card title="Detection Results" icon="📋">
            {loading ? (
              <Spinner label="Analyzing image..." />
            ) : error ? (
              <div className="bg-red-50 border border-red-200 text-red-800 rounded-2xl p-4">{error}</div>
            ) : !result ? (
              <div className="text-center text-slate-500 py-10">
                <div className="text-4xl">🔎</div>
                <p className="mt-2">Upload an image to see detection results</p>
              </div>
            ) : (
              <div className="space-y-4">
                {annotatedSrc ? (
                  <div className="rounded-2xl overflow-hidden border border-slate-200">
                    <img src={annotatedSrc} alt="Annotated" className="w-full object-contain bg-white" />
                  </div>
                ) : null}

                {showAlertBanner ? (
                  <div className="bg-red-50 border border-red-200 text-red-800 rounded-2xl p-4">
                    <div className="font-semibold">Injury detected.</div>
                    <div className="text-sm">
                      {injuryDetections.length ? `${injuryDetections.length} animal(s) flagged` : ""}
                      {maxProb ? ` (max ${(maxProb * 100).toFixed(1)}%)` : ""}
                      <a className="ml-2 underline" href="/alerts">
                        View alerts
                      </a>
                    </div>
                  </div>
                ) : null}

                {Array.isArray(result.detections) && result.detections.length > 0 ? (
                  <div className="space-y-2">
                    <h5 className="text-slate-900 font-semibold">Detections ({result.detections.length})</h5>
                    {result.detections.map((det, idx) => {
                      const injuryProb = typeof det?.injury_probability === "number" ? det.injury_probability : 0;
                      const injuryDetected = injuryProb >= 0.75;
                      const className = det?.class_name || det?.class || "Unknown";
                      const confidence = typeof det?.confidence === "number" ? det.confidence : 0;
                      const bbox = Array.isArray(det?.bbox) ? det.bbox : null;
                      const indicators = Array.isArray(det?.injury_indicators) ? det.injury_indicators : [];

                      return (
                        <div key={`${className}-${idx}`} className="border border-slate-200 rounded-2xl p-4 bg-white">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-slate-900">{className}</span>
                              <Badge tone="slate">{(confidence * 100).toFixed(1)}%</Badge>
                              {injuryDetected ? <Badge tone="red">INJURY DETECTED</Badge> : null}
                            </div>
                            <div className={`text-sm ${injuryDetected ? "text-red-700" : "text-emerald-700"}`}>
                              Injury Probability: {(injuryProb * 100).toFixed(1)}%
                            </div>
                          </div>
                          <div className="mt-3 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3">
                            <div>Bounding Box: {bbox ? `[${bbox.join(", ")}]` : "N/A"}</div>
                            {indicators.length ? <div className="mt-1">Indicators: {indicators.join(", ")}</div> : null}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-sky-50 border border-sky-200 text-sky-800 rounded-2xl p-4">
                    No animals detected in the image. Try a different image or check that the YOLO model is loaded.
                  </div>
                )}

                {Array.isArray(result.alerts) && result.alerts.length > 0 ? (
                  <div className="bg-red-50 border border-red-200 text-red-800 rounded-2xl p-4">
                    <strong>{result.alerts.length} Alert(s) Generated!</strong>
                  </div>
                ) : null}

                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
                    <span className="font-semibold text-slate-900">My Location</span>
                    <button
                      id="result-map-locate"
                      type="button"
                      className="text-sm px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition"
                      title="Find my location"
                    >
                      <span aria-hidden>⌖</span>
                    </button>
                  </div>
                  <div className="p-4">
                    <div id="result-map" className="w-full h-[220px] bg-slate-100 rounded-2xl" />
                    <div className="mt-2 text-sm text-slate-500" id="result-map-status">
                      Waiting for location permission...
                    </div>
                  </div>
                </div>
              </div>
            )}
            </Card>
          </RevealOnScroll>
        </div>

        <div className="mt-6">
          <RevealOnScroll direction="up" delay={120}>
            <Card title="How It Works" icon="ℹ️">
            <ol className="list-decimal ml-5 space-y-2 text-slate-700">
              <li>Upload an image containing animals (domestic or wild)</li>
              <li>The system uses YOLOv8 to detect and identify animals in the image</li>
              <li>
                Each detected animal is analyzed for injury indicators such as:
                <ul className="list-disc ml-5 mt-2 space-y-1 text-slate-600">
                  <li>Abnormal posture or body collapse</li>
                  <li>Visible wounds or injuries</li>
                  <li>Asymmetrical stance</li>
                </ul>
              </li>
              <li>If injury probability exceeds 75%, an alert is generated</li>
            </ol>
            </Card>
          </RevealOnScroll>
        </div>
      </div>
    </PageLayout>
  );
}
