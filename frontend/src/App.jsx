import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [parts, setParts] = useState([]);
  const [loadingParts, setLoadingParts] = useState(true);
  const [configName, setConfigName] = useState("");
  const [savedConfigs, setSavedConfigs] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [confirmTarget, setConfirmTarget] = useState(null);

  const [selected, setSelected] = useState({
    frame: "",
    tyre: "",
    gearSet: "",
    brake: "",
    seat: "",
    handlebar: "",
  });

  useEffect(() => {
    fetchParts();
    fetchConfigurations();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const fetchParts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/parts");
      setParts(res.data);
    } catch (err) {
      console.error(err);
      showToast("Could not load the parts catalog. Is the server running?", "error");
    } finally {
      setLoadingParts(false);
    }
  };

  const fetchConfigurations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/configurations");
      setSavedConfigs(res.data);
    } catch (err) {
      console.error("Error fetching configurations:", err);
    }
  };

  const saveConfiguration = async () => {
    if (
      !configName ||
      !selected.frame ||
      !selected.tyre ||
      !selected.gearSet ||
      !selected.brake ||
      !selected.seat ||
      !selected.handlebar
    ) {
      showToast("Select all six components and name your build before saving.", "error");
      return;
    }

    setIsSaving(true);
    try {
      await axios.post("http://localhost:5000/api/configurations", {
        name: configName,
        frame: selected.frame,
        tyre: selected.tyre,
        gearSet: selected.gearSet,
        brake: selected.brake,
        seat: selected.seat,
        handlebar: selected.handlebar,
      });

      showToast(`"${configName}" saved to your builds.`, "success");
      setConfigName("");
      setSelected({
        frame: "",
        tyre: "",
        gearSet: "",
        brake: "",
        seat: "",
        handlebar: "",
      });
      fetchConfigurations();
    } catch (error) {
      console.error(error);
      showToast("Could not save this build. Check your connection and try again.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const getPartsByCategory = (category) => {
    return parts.filter((part) => part.category.toLowerCase() === category.toLowerCase());
  };

  const getSelectedPart = (id) => {
    return parts.find((part) => part._id === id);
  };

  const totalPrice =
    (getSelectedPart(selected.frame)?.price || 0) +
    (getSelectedPart(selected.tyre)?.price || 0) +
    (getSelectedPart(selected.gearSet)?.price || 0) +
    (getSelectedPart(selected.brake)?.price || 0) +
    (getSelectedPart(selected.seat)?.price || 0) +
    (getSelectedPart(selected.handlebar)?.price || 0);

  const requestDelete = (id, name) => setConfirmTarget({ id, name });
  const cancelDelete = () => setConfirmTarget(null);

  const confirmDeleteConfiguration = async () => {
    if (!confirmTarget) return;
    try {
      await axios.delete(`http://localhost:5000/api/configurations/${confirmTarget.id}`);
      showToast(`"${confirmTarget.name}" removed from your builds.`, "success");
      fetchConfigurations();
    } catch (error) {
      console.error(error);
      showToast("Could not delete this build. Try again.", "error");
    } finally {
      setConfirmTarget(null);
    }
  };

  const loadConfiguration = (config) => {
    setConfigName(config.name);
    setSelected({
      frame: config.frame?._id || "",
      tyre: config.tyre?._id || "",
      gearSet: config.gearSet?._id || "",
      brake: config.brake?._id || "",
      seat: config.seat?._id || "",
      handlebar: config.handlebar?._id || "",
    });
    showToast(`Loaded "${config.name}" into the build sheet.`, "success");
  };

  const buildNumber = String(savedConfigs.length + 1).padStart(3, "0");

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <svg className="logo-mark" viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
            <circle cx="16" cy="16" r="13" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
            <circle cx="16" cy="16" r="3" fill="var(--accent)" />
            <line x1="16" y1="2.5" x2="16" y2="8.5" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="16" y1="23.5" x2="16" y2="29.5" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="2.5" y1="16" x2="8.5" y2="16" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="23.5" y1="16" x2="29.5" y2="16" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <div>
            <p className="kicker">Custom Build Configurator</p>
            <h1 className="wordmark">CycleForge</h1>
          </div>
        </div>
        <span className="build-tag">Build Sheet No. {buildNumber}</span>
      </header>

      <section className="stats-row">
        <div className="stat-card">
          <span className="stat-label">Saved Builds</span>
          <span className="stat-value">{String(savedConfigs.length).padStart(2, "0")}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Current Build Total</span>
          <span className="stat-value">₹{totalPrice.toLocaleString("en-IN")}</span>
        </div>
      </section>

      <main className="main-grid">
        {/* LEFT PANEL */}
        <section className="panel">
          <h2 className="panel-title">Build Sheet</h2>

          <div className="field-group">
            <label className="field-label" htmlFor="configName">
              Build Name
            </label>
            <input
              id="configName"
              className="text-input"
              type="text"
              value={configName}
              onChange={(e) => setConfigName(e.target.value)}
              placeholder="e.g. Weekend Racer"
            />
          </div>

          {loadingParts ? (
            <p className="loading-row">Loading parts catalog…</p>
          ) : (
            <>
              <Dropdown
                label="Frame"
                options={getPartsByCategory("Frame")}
                value={selected.frame}
                onChange={(value) => setSelected({ ...selected, frame: value })}
              />
              <Dropdown
                label="Tyre"
                options={getPartsByCategory("Tyre")}
                value={selected.tyre}
                onChange={(value) => setSelected({ ...selected, tyre: value })}
              />
              <Dropdown
                label="Gear Set"
                options={getPartsByCategory("Gear Set")}
                value={selected.gearSet}
                onChange={(value) => setSelected({ ...selected, gearSet: value })}
              />
              <Dropdown
                label="Brake"
                options={getPartsByCategory("Brake")}
                value={selected.brake}
                onChange={(value) => setSelected({ ...selected, brake: value })}
              />
              <Dropdown
                label="Seat"
                options={getPartsByCategory("Seat")}
                value={selected.seat}
                onChange={(value) => setSelected({ ...selected, seat: value })}
              />
              <Dropdown
                label="Handlebar"
                options={getPartsByCategory("Handlebar")}
                value={selected.handlebar}
                onChange={(value) => setSelected({ ...selected, handlebar: value })}
              />
            </>
          )}

          <button className="btn-primary" onClick={saveConfiguration} disabled={isSaving}>
            {isSaving ? "Saving…" : "Save Configuration"}
          </button>
        </section>

        {/* RIGHT PANEL */}
        <section className="panel">
          <h2 className="panel-title">Live Preview</h2>

          <div className="bike-diagram-wrap">
            <BikeDiagram
              active={{
                frame: !!selected.frame,
                tyre: !!selected.tyre,
                gearSet: !!selected.gearSet,
                brake: !!selected.brake,
                seat: !!selected.seat,
                handlebar: !!selected.handlebar,
              }}
            />
          </div>

          <div className="breakdown-list">
            {Object.entries(selected).map(([key, value]) => {
              const part = getSelectedPart(value);
              if (!part) return null;
              return (
                <div className="breakdown-row" key={key}>
                  <span className="part-name">{part.name}</span>
                  <span className="leader" />
                  <span className="part-price">₹{part.price.toLocaleString("en-IN")}</span>
                </div>
              );
            })}
            {!selected.frame &&
              !selected.tyre &&
              !selected.gearSet &&
              !selected.brake &&
              !selected.seat &&
              !selected.handlebar && (
                <p className="breakdown-empty">Choose components on the left to build your spec sheet.</p>
              )}
          </div>

          <div className="total-row">
            <span>Total</span>
            <span>₹{totalPrice.toLocaleString("en-IN")}</span>
          </div>
        </section>
      </main>

      <section className="saved-section">
        <h2 className="section-title">Saved Builds</h2>

        {savedConfigs.length === 0 ? (
          <div className="empty-state">No builds saved yet — configure one above and save it to see it here.</div>
        ) : (
          <div className="saved-grid">
            {savedConfigs.map((config, index) => (
              <ConfigCard
                key={config._id}
                config={config}
                index={index}
                onLoad={() => loadConfiguration(config)}
                onDelete={() => requestDelete(config._id, config.name)}
              />
            ))}
          </div>
        )}
      </section>

      {toast && (
        <div className={`toast toast-${toast.type}`} role="status">
          {toast.message}
        </div>
      )}

      {confirmTarget && (
        <div className="modal-overlay" onClick={cancelDelete}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <h3 className="modal-title">Delete Build</h3>
            <p className="modal-body">
              Remove "{confirmTarget.name}" permanently? This can't be undone.
            </p>
            <div className="modal-actions">
              <button className="btn-ghost" onClick={cancelDelete}>
                Cancel
              </button>
              <button className="btn-danger" onClick={confirmDeleteConfiguration}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Dropdown({ label, options, value, onChange }) {
  return (
    <div className="field-group">
      <label className="field-label">{label}</label>
      <div className="select-wrapper">
        <select className="select-input" value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">Select {label}</option>
          {options.map((option) => (
            <option key={option._id} value={option._id}>
              {option.name} — ₹{option.price.toLocaleString("en-IN")}
            </option>
          ))}
        </select>
        <span className="select-chevron" aria-hidden="true">
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </div>
  );
}

function BikeDiagram({ active }) {
  return (
    <svg viewBox="0 0 420 220" className="bike-svg" role="img" aria-label="Bicycle build preview">
      <g className="bike-spokes">
        <line x1="95" y1="112" x2="95" y2="208" />
        <line x1="71" y1="136" x2="119" y2="184" />
        <line x1="119" y1="136" x2="71" y2="184" />
        <line x1="325" y1="112" x2="325" y2="208" />
        <line x1="301" y1="136" x2="349" y2="184" />
        <line x1="349" y1="136" x2="301" y2="184" />
      </g>

      <g className={`bike-part wheel-part ${active.tyre ? "is-active" : ""}`}>
        <circle cx="95" cy="160" r="50" fill="none" strokeWidth="9" />
        <circle cx="325" cy="160" r="50" fill="none" strokeWidth="9" />
      </g>

      <g className={`bike-part frame-part ${active.frame ? "is-active" : ""}`} strokeWidth="5" fill="none">
        <line x1="178" y1="62" x2="288" y2="74" />
        <line x1="178" y1="160" x2="178" y2="62" />
        <line x1="178" y1="160" x2="288" y2="74" />
        <line x1="288" y1="74" x2="325" y2="160" />
        <line x1="178" y1="160" x2="95" y2="160" />
        <line x1="178" y1="62" x2="95" y2="160" />
      </g>

      <g className={`bike-part seat-part ${active.seat ? "is-active" : ""}`} strokeWidth="5" fill="none" strokeLinecap="round">
        <line x1="178" y1="62" x2="160" y2="50" />
        <ellipse cx="148" cy="48" rx="22" ry="6" fill="none" />
      </g>

      <g className={`bike-part handlebar-part ${active.handlebar ? "is-active" : ""}`} strokeWidth="5" fill="none" strokeLinecap="round">
        <line x1="288" y1="74" x2="298" y2="42" />
        <line x1="282" y1="42" x2="312" y2="42" />
      </g>

      <g className={`bike-part brake-part ${active.brake ? "is-active" : ""}`} strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M85 118 L95 110 L105 118" />
        <path d="M315 118 L325 110 L335 118" />
      </g>

      <g className={`bike-part gear-part ${active.gearSet ? "is-active" : ""}`} fill="none" strokeWidth="4">
        <circle cx="178" cy="160" r="16" />
        <circle cx="95" cy="160" r="8" />
        <line x1="178" y1="160" x2="95" y2="160" strokeDasharray="3 4" />
      </g>
    </svg>
  );
}

function ConfigCard({ config, index, onLoad, onDelete }) {
  const total =
    (config.frame?.price || 0) +
    (config.tyre?.price || 0) +
    (config.gearSet?.price || 0) +
    (config.brake?.price || 0) +
    (config.seat?.price || 0) +
    (config.handlebar?.price || 0);

  return (
    <div className="config-card">
      <span className="config-card-tag">No. {String(index + 1).padStart(3, "0")}</span>
      <h3 className="config-card-title">{config.name}</h3>

      <div className="config-card-parts">
        <div>
          <span>Frame</span>
          <span>{config.frame?.name || "—"}</span>
        </div>
        <div>
          <span>Tyre</span>
          <span>{config.tyre?.name || "—"}</span>
        </div>
        <div>
          <span>Gear Set</span>
          <span>{config.gearSet?.name || "—"}</span>
        </div>
        <div>
          <span>Brake</span>
          <span>{config.brake?.name || "—"}</span>
        </div>
        <div>
          <span>Seat</span>
          <span>{config.seat?.name || "—"}</span>
        </div>
        <div>
          <span>Handlebar</span>
          <span>{config.handlebar?.name || "—"}</span>
        </div>
      </div>

      <div className="config-card-total">
        <span>Total</span>
        <span>₹{total.toLocaleString("en-IN")}</span>
      </div>

      <div className="config-card-actions">
        <button className="btn-secondary" onClick={onLoad}>
          Load
        </button>
        <button className="btn-danger-outline" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default App;
