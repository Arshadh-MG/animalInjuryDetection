import { useEffect, useMemo, useState } from "react";
import Card from "../components/Card";
import PageLayout from "../components/PageLayout";
import RevealOnScroll from "../components/RevealOnScroll";
import Spinner from "../components/Spinner";
import { liveCameraAction } from "../services/api";

const NO_FEED_SVG = [
  "data:image/svg+xml;base64,",
  "PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2YzZjRmNiIvPjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiBmb250LXNpemU9IjE2IiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Tm8gRmVlZDwvdGV4dD48L3N2Zz4=",
].join("");

export default function LiveCamera() {
  const [cameraId, setCameraId] = useState("");
  const [source, setSource] = useState("webcam");
  const [rtspUrl, setRtspUrl] = useState("");
  const [cameras, setCameras] = useState([]);
  const [loading, setLoading] = useState(false);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState("");

  // Pre‑configured forest camera RTSP URL – REPLACE WITH YOUR ACTUAL URL
  const forestRtsp = "rtsp://your-forest-camera-ip/stream"; // <-- Change this

  const effectiveRtspUrl = useMemo(() => {
    if (source === "webcam") return "";
    if (source === "forest") return forestRtsp;
    return rtspUrl;
  }, [forestRtsp, rtspUrl, source]);

  async function loadCameras() {
    try {
      setLoading(true);
      const res = await liveCameraAction({ action: "status" });
      setCameras(Array.isArray(res?.cameras) ? res.cameras : []);
      setError("");
    } catch (e) {
      setError(e?.message || "Error loading cameras");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCameras();
    const id = setInterval(loadCameras, 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (source === "forest") setRtspUrl(forestRtsp);
    if (source === "webcam") setRtspUrl("");
  }, [forestRtsp, source]);

  async function startCamera(e) {
    e.preventDefault();
    setError("");
    setStarting(true);
    try {
      const res = await liveCameraAction({
        action: "start",
        camera_id: cameraId,
        rtsp_url: effectiveRtspUrl,
      });

      if (res?.status === "success") {
        window.alert("Camera started successfully!");
        setCameraId("");
        setSource("webcam");
        setRtspUrl("");
        await loadCameras();
      } else {
        window.alert("Error: " + (res?.error || res?.message || "Unknown error"));
      }
    } catch (e2) {
      window.alert("Error: " + (e2?.message || "Unknown error"));
    } finally {
      setStarting(false);
    }
  }

  async function stopCamera(id) {
    if (!window.confirm("Stop camera " + id + "?")) return;
    try {
      const res = await liveCameraAction({ action: "stop", camera_id: id });
      if (res?.status === "success") await loadCameras();
      else window.alert("Error: " + (res?.error || res?.message || "Unknown error"));
    } catch (e) {
      window.alert("Error: " + (e?.message || "Unknown error"));
    }
  }

  const activeCameras = cameras.filter((c) => c?.running);

  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll direction="up">
          <h1 className="text-3xl font-bold text-slate-900">Live Camera Monitoring</h1>
        </RevealOnScroll>

        {error ? (
          <div className="mt-6 bg-red-50 border border-red-200 text-red-800 rounded-2xl p-4">{error}</div>
        ) : null}

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="space-y-4">
            <RevealOnScroll direction="left" delay={60}>
              <Card title="Add Camera" icon="➕">
              <form onSubmit={startCamera} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Camera ID</label>
                  <input
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 bg-white"
                    placeholder="e.g., forest_cam_01"
                    value={cameraId}
                    onChange={(e) => setCameraId(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">Camera Source</label>
                  <div className="mt-2 space-y-2 text-sm text-slate-700">
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="cameraSource"
                        value="webcam"
                        checked={source === "webcam"}
                        onChange={() => setSource("webcam")}
                      />
                      Laptop Webcam (default)
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="cameraSource"
                        value="forest"
                        checked={source === "forest"}
                        onChange={() => setSource("forest")}
                      />
                      Forest Camera (pre‑configured RTSP)
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="cameraSource"
                        value="custom"
                        checked={source === "custom"}
                        onChange={() => setSource("custom")}
                      />
                      Custom RTSP URL
                    </label>
                  </div>
                </div>

                <div className={`${source === "webcam" ? "opacity-50" : "opacity-100"} transition`}>
                  <label className="block text-sm font-medium text-slate-700">RTSP URL</label>
                  <input
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 bg-white"
                    placeholder="rtsp://example.com/stream"
                    value={effectiveRtspUrl}
                    onChange={(e) => setRtspUrl(e.target.value)}
                    disabled={source === "webcam" || source === "forest"}
                  />
                  <p className="mt-1 text-xs text-slate-500">Enter the RTSP URL of your camera</p>
                </div>

                <button
                  type="submit"
                  disabled={starting}
                  className="w-full bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm hover:bg-emerald-700 hover:shadow-md transition disabled:opacity-60"
                >
                  {starting ? "Starting..." : "Start Camera"}
                </button>
              </form>
              </Card>
            </RevealOnScroll>

            <RevealOnScroll direction="left" delay={90}>
              <Card title="Active Cameras" icon="📃">
              {loading ? (
                <Spinner label="Loading..." />
              ) : cameras.length ? (
                <div className="space-y-2">
                  {cameras.map((cam) => (
                    <div
                      key={cam.camera_id}
                      className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200"
                    >
                      <div>
                        <div className="font-semibold text-slate-900">{cam.camera_id}</div>
                        <div className="text-xs text-slate-500">{cam.rtsp_url || "Default Camera"}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            cam.running ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {cam.running ? "Active" : "Stopped"}
                        </span>
                        <button
                          type="button"
                          onClick={() => stopCamera(cam.camera_id)}
                          className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-sm hover:bg-red-700 transition"
                        >
                          Stop
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-slate-500 py-6">
                  <div className="text-3xl">📵</div>
                  <p className="mt-2">No active cameras</p>
                </div>
              )}
              </Card>
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-2">
            <RevealOnScroll direction="right" delay={120}>
              <Card title="Camera Feeds" icon="🖥️">
              {activeCameras.length === 0 ? (
                <div className="text-center text-slate-500 py-10">
                  <div className="text-4xl">📵</div>
                  <p className="mt-2">No active camera feeds</p>
                  <p className="text-sm">Add a camera to start monitoring</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {activeCameras.map((cam) => (
                    <div
                      key={cam.camera_id}
                      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-md"
                    >
                      <img
                        src={`/video-feed/${cam.camera_id}`}
                        alt="Camera Feed"
                        className="w-full h-[26rem] object-contain bg-black"
                        onError={(e) => {
                          e.currentTarget.src = NO_FEED_SVG;
                        }}
                      />
                      <div className="p-4">
                        <div className="font-semibold text-slate-900">{cam.camera_id}</div>
                        <p className="mt-1 text-xs text-slate-500">
                          Frames: {cam?.stats?.frames_processed} | Animals: {cam?.stats?.animals_detected} | Alerts:{" "}
                          {cam?.stats?.alerts_generated}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              </Card>
            </RevealOnScroll>
          </div>
        </div>

        <div className="mt-6">
          <RevealOnScroll direction="up" delay={150}>
            <Card title="How Live Monitoring Works" icon="ℹ️">
            <ol className="list-decimal ml-5 space-y-2 text-slate-700">
              <li>Add a camera by providing a Camera ID and selecting a source.</li>
              <li>If &quot;Laptop Webcam&quot; is chosen, the system uses your default camera.</li>
              <li>
                If &quot;Forest Camera&quot; is chosen, a pre‑configured RTSP URL is used (you can change it in the code).
              </li>
              <li>If &quot;Custom RTSP URL&quot; is chosen, enter the URL manually.</li>
              <li>The system continuously processes frames in real‑time.</li>
              <li>YOLOv8 detects animals in each frame.</li>
              <li>SlowFast Network analyzes motion patterns using a sliding window buffer.</li>
              <li>
                Injury indicators detected: limping, leg dragging, sudden collapse, prolonged immobility, distress
                patterns.
              </li>
              <li>Alerts are generated immediately when injury probability exceeds 75%.</li>
              <li>Duplicate alerts are prevented within 5 minutes per camera zone.</li>
            </ol>
            </Card>
          </RevealOnScroll>
        </div>
      </div>
    </PageLayout>
  );
}
