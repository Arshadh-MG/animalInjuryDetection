import { useEffect, useMemo, useState } from "react";
import Badge from "../components/Badge";
import Card from "../components/Card";
import PageLayout from "../components/PageLayout";
import RevealOnScroll from "../components/RevealOnScroll";
import Spinner from "../components/Spinner";
import { getAlerts } from "../services/api";
import { alertsServiceEnabled, getRecentStoredAlerts, storeAlertsBulk } from "../services/alertsService";

function severityTone(severity) {
  switch (severity) {
    case "critical":
      return "red";
    case "high":
      return "amber";
    case "medium":
      return "sky";
    case "low":
      return "emerald";
    default:
      return "slate";
  }
}

export default function Alerts() {
  const [allAlerts, setAllAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [severity, setSeverity] = useState("");
  const [mode, setMode] = useState("");
  const [animal, setAnimal] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({ severity: "", mode: "", animal: "" });

  async function load() {
    try {
      setLoading(true);
      if (alertsServiceEnabled()) {
        let storedList = [];
        try {
          const backendAlerts = await getAlerts();
          if (Array.isArray(backendAlerts) && backendAlerts.length) {
            storeAlertsBulk(backendAlerts).catch(() => {});
          }
        } catch {
          // ignore; we can still try stored list
        }

        try {
          const stored = await getRecentStoredAlerts(200);
          storedList = Array.isArray(stored) ? stored : [];
        } catch {
          storedList = [];
        }

        if (storedList.length > 0) {
          setAllAlerts(storedList);
        } else {
          const backendAlerts = await getAlerts();
          setAllAlerts(Array.isArray(backendAlerts) ? backendAlerts : []);
        }
      } else {
        const alerts = await getAlerts();
        setAllAlerts(Array.isArray(alerts) ? alerts : []);
      }
      setError("");
    } catch (e) {
      setError(e?.message || "Error loading alerts");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    const id = setInterval(load, 30000);
    return () => clearInterval(id);
  }, []);

  const filtered = useMemo(() => {
    const s = appliedFilters.severity;
    const m = appliedFilters.mode;
    const a = appliedFilters.animal.toLowerCase();
    let list = Array.isArray(allAlerts) ? [...allAlerts] : [];

    if (s) list = list.filter((x) => x?.severity === s);
    if (m) list = list.filter((x) => x?.input_mode === m);
    if (a) list = list.filter((x) => String(x?.animal_class || "").toLowerCase().includes(a));

    list.sort((x, y) => new Date(y?.timestamp).getTime() - new Date(x?.timestamp).getTime());
    return list;
  }, [allAlerts, appliedFilters]);

  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll direction="up">
          <h1 className="text-3xl font-bold text-slate-900">Wildlife Injury Alerts</h1>
        </RevealOnScroll>

        <div className="mt-6">
          <RevealOnScroll direction="up" delay={60}>
            <Card title="Filters" icon="🧰">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700">Severity</label>
                <select
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 bg-white"
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                >
                  <option value="">All</option>
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Input Mode</label>
                <select
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 bg-white"
                  value={mode}
                  onChange={(e) => setMode(e.target.value)}
                >
                  <option value="">All</option>
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                  <option value="live_camera">Live Camera</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Animal Class</label>
                <input
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 bg-white"
                  placeholder="e.g., dog"
                  value={animal}
                  onChange={(e) => setAnimal(e.target.value)}
                />
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => setAppliedFilters({ severity, mode, animal })}
                  className="w-full bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm hover:bg-emerald-700 hover:shadow-md transition"
                >
                  Apply Filters
                </button>
              </div>
            </div>
            </Card>
          </RevealOnScroll>
        </div>

        <div className="mt-4">
          <RevealOnScroll direction="up" delay={90}>
            <Card
            title="Alert List"
            icon="📃"
            actions={<Badge tone="emerald">{filtered.length} alert{filtered.length !== 1 ? "s" : ""}</Badge>}
          >
            {loading ? (
              <Spinner label="Loading alerts..." />
            ) : error ? (
              <div className="bg-red-50 border border-red-200 text-red-800 rounded-2xl p-4">Error loading alerts</div>
            ) : filtered.length === 0 ? (
              <div className="text-center text-slate-500 py-10">
                <div className="text-4xl">🔕</div>
                <p className="mt-2">No alerts yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((alert, idx) => {
                  const severityValue = alert?.severity || "unknown";
                  const statusValue = alert?.status === "active" ? "Active" : "Resolved";
                  const injuryProb = typeof alert?.injury_probability === "number" ? alert.injury_probability : 0;
                  const yoloConf = typeof alert?.yolo_confidence === "number" ? alert.yolo_confidence : 0;
                  const bbox = Array.isArray(alert?.bounding_box) ? alert.bounding_box : [];

                  return (
                    <div
                      key={`${alert?.timestamp || "t"}-${idx}`}
                      className="bg-white border border-slate-200 rounded-2xl p-5"
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-lg font-semibold text-slate-900">{alert?.animal_class}</span>
                            <Badge tone={severityTone(severityValue)}>{severityValue}</Badge>
                            <Badge tone={statusValue === "Active" ? "emerald" : "slate"}>{statusValue}</Badge>
                          </div>
                          <div className="mt-3 space-y-1 text-sm text-slate-700">
                            <p>
                              <strong>Alert Type:</strong> {alert?.alert_type}
                            </p>
                            <p>
                              <strong>Input Mode:</strong> {alert?.input_mode}
                            </p>
                            <p>
                              <strong>Camera ID:</strong> {alert?.camera_id}
                            </p>
                            <p>
                              <strong>Timestamp:</strong> {alert?.timestamp}
                            </p>
                          </div>
                        </div>

                        <div className="md:w-80">
                          <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-sm text-slate-700 space-y-1">
                            <p>
                              <strong>YOLO Confidence:</strong> {(yoloConf * 100).toFixed(1)}%
                            </p>
                            <p>
                              <strong>Injury Probability:</strong>{" "}
                              <span className={injuryProb >= 0.75 ? "text-red-700 font-semibold" : ""}>
                                {(injuryProb * 100).toFixed(1)}%
                              </span>
                            </p>
                            <p>
                              <strong>Bounding Box:</strong> [{bbox.join(", ")}]
                            </p>
                          </div>

                          {alert?.evidence_path ? (
                            <a
                              href={alert.evidence_path}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex mt-3 items-center justify-center w-full bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition"
                            >
                              View Evidence
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            </Card>
          </RevealOnScroll>
        </div>
      </div>
    </PageLayout>
  );
}
