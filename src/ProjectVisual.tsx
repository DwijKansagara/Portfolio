export function ProjectVisual({ type }: { type: string }) {
  if (type === "karbs") {
    return (
      <div className="project-visual">
        <div className="project-art karbs-art">
          <div className="art-grid-overlay" aria-hidden="true" />
          <div className="karbs-desktop">
            <div className="karbs-chrome mono">
              <span className="karbs-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>karbs-runtime // win32-tauri</span>
              <span className="karbs-live">BRIDGE SYNC</span>
            </div>

            <div className="karbs-workspace">
              <div className="karbs-bridge">
                <div className="bridge-node">
                  <span className="mono">AGENT A</span>
                  <strong>Codex</strong>
                </div>
                <div className="bridge-link" aria-hidden="true">
                  <span className="bridge-pulse" />
                </div>
                <div className="karbs-emblem">
                  <svg viewBox="0 0 80 80" role="img" aria-label="Karbs K mark">
                    <rect
                      x="8"
                      y="8"
                      width="64"
                      height="64"
                      rx="14"
                      fill="#050506"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M29 22v36m25-36L31 40l23 18"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="56" cy="22" r="3.5" fill="#ff2d55" />
                  </svg>
                </div>
                <div className="bridge-link" aria-hidden="true">
                  <span className="bridge-pulse delay" />
                </div>
                <div className="bridge-node">
                  <span className="mono">AGENT B</span>
                  <strong>Gemini</strong>
                </div>
              </div>

              <div className="karbs-console mono" aria-hidden="true">
                <div className="k-line">
                  <span className="k-tag">TOOL</span>
                  <span>fs.attach_workspace(&quot;src/&quot;)</span>
                  <span className="k-ok">OK</span>
                </div>
                <div className="k-line">
                  <span className="k-tag">EXEC</span>
                  <span>desktop.inspect_window(active)</span>
                  <span className="k-ok">OK</span>
                </div>
                <div className="k-line">
                  <span className="k-tag accent">VOICE</span>
                  <span>ptt_whisper_stream --low-latency</span>
                  <span className="k-live">LIVE</span>
                </div>
              </div>
            </div>
          </div>
          <span className="art-label">CODEX · GEMINI · DESKTOP</span>
        </div>
      </div>
    );
  }

  if (type === "lumina") {
    return (
      <div className="project-visual">
        <div className="project-art lumina-art">
          <div className="art-grid-overlay" aria-hidden="true" />
          <div className="lumina-stage">
            <div className="lumina-hud mono" aria-hidden="true">
              <span>SYNTH ENGINE // WEB AUDIO</span>
              <span>FFT 2048 BINS</span>
            </div>

            <div className="music-orb">
              <div className="music-ring ring-a" />
              <div className="music-ring ring-b" />
              <div className="music-ring ring-c" />
              <div className="gesture-arc" aria-hidden="true" />
              <span>♫</span>
            </div>

            <div className="equalizer" aria-hidden="true">
              {Array.from({ length: 24 }).map((_, index) => (
                <span key={index} />
              ))}
            </div>
          </div>

          <span className="art-label">AI MUSIC INTERACTION</span>
        </div>
      </div>
    );
  }

  if (type === "jarvis") {
    return (
      <div className="project-visual">
        <div className="project-art jarvis-art">
          <div className="art-grid-overlay" aria-hidden="true" />
          <div className="hud-circle hud-one" />
          <div className="hud-circle hud-two" />
          <div className="hud-circle hud-three" />

          <div className="hud-line line-one" />
          <div className="hud-line line-two" />

          <div className="jarvis-core-wrap">
            <div className="jarvis-wave left" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="jarvis-core">
              <span>AI</span>
            </div>
            <div className="jarvis-wave right" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>

          <div className="system-data">
            <span>SYSTEM ONLINE</span>
            <span>VOICE READY</span>
            <span>CORE ACTIVE</span>
          </div>

          <div className="jarvis-telemetry mono" aria-hidden="true">
            <span>LATENCY // 12MS</span>
            <span>PIPELINE // PYTHON</span>
            <span>INPUT // VOICE</span>
          </div>

          <span className="art-label">INTELLIGENT SYSTEM</span>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual">
      <div className="project-art avengers-art">
        <div className="art-grid-overlay" aria-hidden="true" />
        <div className="cinema-letterbox top" aria-hidden="true">
          <span className="mono">2.39:1 ANAMORPHIC</span>
          <span className="mono">TC 00:01:24:18</span>
        </div>
        <div className="cinema-beam" aria-hidden="true" />

        <div className="portal portal-one" />
        <div className="portal portal-two" />
        <div className="portal portal-three" />

        <div className="avengers-symbol">
          <span>C</span>
        </div>

        <div className="particle particle-one" />
        <div className="particle particle-two" />
        <div className="particle particle-three" />
        <div className="particle particle-four" />

        <div className="cinema-letterbox bottom" aria-hidden="true" />
        <span className="art-label">CREATIVE WEB EXPERIENCE</span>
      </div>
    </div>
  );
}
