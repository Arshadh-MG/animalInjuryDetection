import { useMemo, useRef, useState } from "react";
import Badge from "../components/Badge";
import Card from "../components/Card";
import PageLayout from "../components/PageLayout";
import Spinner from "../components/Spinner";
import RevealOnScroll from "../components/RevealOnScroll";
import { uploadVideo } from "../services/api";

function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

export default function VideoUpload() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const annotatedVideoSrc = useMemo(() => {
    if (!result?.annotated_video) return "";
    const base = String(result.annotated_video).split("/").pop();
    return `/static/annotated/${base}`;
  }, [result]);

  async function onSubmit(e) {
    e.preventDefault();
    if (!file) return;
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const data = await uploadVideo(file);
      if (data?.error) setError(data.error);
      else setResult(data);
    } catch (err) {
      setError(err?.message || "Error uploading video");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll direction="up">
          <h1 className="text-3xl font-bold text-slate-900">Video Upload & Analysis</h1>
        </RevealOnScroll>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <RevealOnScroll direction="left" delay={60}>
            <Card title="Upload Video" icon="⬆️">
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Select Video File</label>
                <input
                  ref={inputRef}
                  type="file"
                  className="mt-1 block w-full text-sm"
                  accept="video/*"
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
                <p className="mt-2 text-slate-700">Drag and drop video here or click to browse</p>
                <p className="mt-1 text-xs text-slate-500">Supported: MP4, AVI, MOV, MKV, FLV</p>
                {file ? (
                  <p className="mt-3 text-xs text-slate-600">
                    <span className="font-medium">{file.name}</span> ({formatFileSize(file.size)})
                  </p>
                ) : null}
              </button>

              <button
                type="submit"
                disabled={!file || loading}
                className="w-full bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm hover:bg-emerald-700 hover:shadow-md transition disabled:opacity-60"
              >
                Analyze Video
              </button>

              {loading ? (
                <div className="border border-slate-200 rounded-2xl bg-white p-4">
                  <Spinner label="Processing video... This may take a while." />
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full w-full bg-emerald-500 animate-pulse" />
                  </div>
                </div>
              ) : null}
            </form>
            </Card>
          </RevealOnScroll>

          <RevealOnScroll direction="right" delay={90}>
            <Card title="Processing Results" icon="📋">
            {loading ? (
              <Spinner label="Processing video..." />
            ) : error ? (
              <div className="bg-red-50 border border-red-200 text-red-800 rounded-2xl p-4">{error}</div>
            ) : !result ? (
              <div className="text-center text-slate-500 py-10">
                <div className="text-4xl">🎥</div>
                <p className="mt-2">Upload a video to see processing results</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-sky-50 border border-sky-200 text-sky-800 rounded-2xl p-4">
                  <strong>Video Processed:</strong> {result.total_frames_processed} frames, {result.unique_animals} unique
                  animal(s) detected
                </div>

                {Array.isArray(result.alerts) && result.alerts.length > 0 ? (
                  <div className="bg-red-50 border border-red-200 text-red-800 rounded-2xl p-4">
                    <div className="font-semibold">Injury detected.</div>
                    <div className="text-sm">
                      {result.alerts.length} alert(s) generated
                      <a className="ml-2 underline" href="/alerts">
                        View alerts
                      </a>
                    </div>
                  </div>
                ) : null}

                {annotatedVideoSrc ? (
                  <div className="space-y-2">
                    <h5 className="text-slate-900 font-semibold">Annotated Video</h5>
                    <video controls className="w-full rounded-2xl border border-slate-200 bg-white">
                      <source src={annotatedVideoSrc} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                ) : null}

                {Array.isArray(result.analysis_results) && result.analysis_results.length > 0 ? (
                  <div className="space-y-2">
                    <h5 className="text-slate-900 font-semibold">Analysis Results</h5>
                    {result.analysis_results.map((anal, idx) => {
                      const injuryDetected =
                        typeof anal?.injury_probability === "number" && anal.injury_probability >= 0.75;
                      return (
                        <div
                          key={`${anal?.animal_class || "animal"}-${idx}`}
                          className="border border-slate-200 rounded-2xl p-4 bg-white"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-slate-900">{anal.animal_class}</span>
                              <Badge tone="slate">YOLO: {((anal.yolo_confidence || 0) * 100).toFixed(1)}%</Badge>
                              {injuryDetected ? <Badge tone="red">INJURY DETECTED</Badge> : <Badge tone="emerald">Normal</Badge>}
                            </div>
                            <div className={`text-sm ${injuryDetected ? "text-red-700" : "text-emerald-700"}`}>
                              Injury Probability: {((anal.injury_probability || 0) * 100).toFixed(1)}%
                            </div>
                          </div>
                          {Array.isArray(anal.indicators) && anal.indicators.length > 0 ? (
                            <div className="mt-3 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3">
                              Indicators: {anal.indicators.join(", ")}
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-sky-50 border border-sky-200 text-sky-800 rounded-2xl p-4">
                    No animals detected in the video
                  </div>
                )}

                {Array.isArray(result.alerts) && result.alerts.length > 0 ? (
                  <div className="bg-red-50 border border-red-200 text-red-800 rounded-2xl p-4">
                    <strong>{result.alerts.length} Alert(s) Generated!</strong>
                  </div>
                ) : null}

                {Array.isArray(result.alerts) && result.alerts.length > 0 ? (
                  <div className="space-y-2">
                    {result.alerts.map((alert, idx) => (
                      <div
                        key={`${alert?.animal_class || "alert"}-${idx}`}
                        className="border border-red-200 bg-white rounded-2xl p-4"
                      >
                        <div className="font-semibold text-red-700">Alert: {alert.animal_class}</div>
                        <div className="text-sm text-slate-700">
                          Injury Probability: {((alert.injury_probability || 0) * 100).toFixed(1)}%
                        </div>
                        <div className="text-xs text-slate-500">Time: {alert.timestamp}</div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            )}
            </Card>
          </RevealOnScroll>
        </div>

        <div className="mt-6">
          <RevealOnScroll direction="up" delay={120}>
            <Card title="How Video Analysis Works" icon="ℹ️">
            <ol className="list-decimal ml-5 space-y-2 text-slate-700">
              <li>Upload a video file containing animals in motion</li>
              <li>The system extracts frames and runs YOLOv8 detection on each frame</li>
              <li>Animals are tracked across frames using the SlowFast Network</li>
              <li>
                Behavioral analysis identifies injury indicators such as:
                <ul className="list-disc ml-5 mt-2 space-y-1 text-slate-600">
                  <li>Limping or uneven gait</li>
                  <li>Leg dragging or abnormal movement</li>
                  <li>Sudden collapse or prolonged immobility</li>
                  <li>Distress movement patterns</li>
                </ul>
              </li>
              <li>Evidence clips are saved when injury is detected</li>
              <li>Alerts are generated when injury probability exceeds 75%</li>
            </ol>
            </Card>
          </RevealOnScroll>
        </div>
      </div>
    </PageLayout>
  );
}
