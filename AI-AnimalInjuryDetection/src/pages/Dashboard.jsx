import { useEffect, useMemo, useState } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import Card from "../components/Card";
import PageLayout from "../components/PageLayout";
import RevealOnScroll from "../components/RevealOnScroll";
import Spinner from "../components/Spinner";
import { getAlerts, getSystemStatus } from "../services/api";

function StatCard({ label, value, icon }) {
  return (
    <div className="bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl shadow-sm p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-600">{label}</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
        </div>
        <div className="text-2xl text-emerald-600">{icon}</div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [systemStatus, setSystemStatus] = useState(null);
  const [alerts, setAlerts] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [status, alertList] = await Promise.all([getSystemStatus(), getAlerts()]);
        if (cancelled) return;
        setSystemStatus(status);
        setAlerts(Array.isArray(alertList) ? alertList : []);
      } catch (e) {
        if (cancelled) return;
        setError(e?.message || "Error fetching system status");
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const chartData = useMemo(() => {
    const list = Array.isArray(alerts) ? alerts : [];
    const imageAlerts = list.filter((a) => a?.input_mode === "image").length;
    const videoAlerts = list.filter((a) => a?.input_mode === "video").length;
    const liveAlerts = list.filter((a) => a?.input_mode === "live_camera").length;
    return [
      { name: "Image Alerts", value: imageAlerts, color: "#10b981" },
      { name: "Video Alerts", value: videoAlerts, color: "#38bdf8" },
      { name: "Live Camera Alerts", value: liveAlerts, color: "#f59e0b" },
    ];
  }, [alerts]);

  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll direction="up">
          <h1 className="text-3xl font-bold text-slate-900">System Dashboard</h1>
        </RevealOnScroll>

        {error ? (
          <div className="mt-6 bg-red-50 border border-red-200 text-red-800 rounded-2xl p-4">{error}</div>
        ) : null}

        {!systemStatus || !alerts ? (
          <div className="mt-8">
            <Spinner label="Loading..." />
          </div>
        ) : (
          <>
            <RevealOnScroll direction="up" delay={60}>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label="Total Alerts" value={systemStatus.total_alerts ?? 0} icon="🔔" />
                <StatCard label="Active Cameras" value={systemStatus.active_cameras ?? 0} icon="📷" />
                <StatCard label="Images Processed" value={0} icon="🖼️" />
                <StatCard label="Videos Processed" value={0} icon="🎞️" />
              </div>
            </RevealOnScroll>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
              <RevealOnScroll direction="left" delay={90}>
                <Card title="System Status" icon="🖥️">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">YOLOv8 Model:</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                        systemStatus.yolo_model_loaded ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"
                      }`}
                    >
                      {systemStatus.yolo_model_loaded ? "Loaded" : "Loading"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">SlowFast Model:</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                        systemStatus.slowfast_model_loaded
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-800"
                      }`}
                    >
                      {systemStatus.slowfast_model_loaded ? "Loaded" : "Loading"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Alert System:</span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                      Active
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Uptime:</span>
                    <span className="text-slate-900">{systemStatus.uptime || "--"}</span>
                  </div>
                </div>
                </Card>
              </RevealOnScroll>

              <RevealOnScroll direction="right" delay={120}>
                <Card title="Alert Statistics" icon="📊">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85}>
                        {chartData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                </Card>
              </RevealOnScroll>
            </div>

            <RevealOnScroll direction="up" delay={150}>
              <Card
              className="mt-6"
              title="Quick Actions"
              icon="⚡"
              actions={
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="/image-upload"
                    className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-emerald-700 transition"
                  >
                    Upload Image
                  </a>
                  <a
                    href="/video-upload"
                    className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-emerald-700 transition"
                  >
                    Upload Video
                  </a>
                  <a
                    href="/live-camera"
                    className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-emerald-700 transition"
                  >
                    Live Camera
                  </a>
                  <a
                    href="/alerts"
                    className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-emerald-700 transition"
                  >
                    View Alerts
                  </a>
                </div>
              }
            >
              </Card>
            </RevealOnScroll>
          </>
        )}
      </div>
    </PageLayout>
  );
}
