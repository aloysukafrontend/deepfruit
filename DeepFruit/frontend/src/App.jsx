import React, { useState, useRef, useCallback } from "react";
import * as XLSX from "xlsx";
import {
  Leaf, ArrowRight, BadgeCheck, Gauge, Microscope, MousePointerClick,
  Camera, Wifi, Sun, BrainCircuit, FileUp, ScanSearch, ShieldCheck,
  Palette, Lightbulb, Download, RotateCcw, Clock,
  Globe, Share2, CircleDot, CheckCircle2, AlertTriangle, Sparkles,
} from "lucide-react";
import { predictFruit, API_URL } from "./api";

/* ============================================================
   DeepFruit / FrescoAI — full prototype (6 screens)
   Detection page posts to the FastAPI backend at API_URL.
   ============================================================ */

const NAV = [
  ["beranda", "Beranda"],
  ["deteksi", "Deteksi"],
  ["cara-kerja", "Cara Kerja"],
  ["panduan", "Panduan Buah"],
];

export default function App() {
  const [page, setPage] = useState("beranda");
  const go = (p) => { setPage(p); window?.scrollTo?.(0, 0); };

  return (
    <div className="root">
      <style>{CSS}</style>
      <Nav page={page} go={go} />
      {page === "beranda" && <Beranda go={go} />}
      {page === "deteksi" && <Deteksi />}
      {page === "cara-kerja" && <CaraKerja go={go} />}
      {page === "panduan" && <Panduan />}
      <Footer />
    </div>
  );
}

/* ---------- shared chrome ---------- */
function Brand({ size = "md" }) {
  return (
    <div className={"brand " + size}>
      <span className="brand-mark"><Leaf size={size === "sm" ? 14 : 17} /></span>DeepFruit
    </div>
  );
}

function Nav({ page, go }) {
  return (
    <header className="nav">
      <div onClick={() => go("beranda")} style={{ cursor: "pointer" }}><Brand /></div>
      <nav className="nav-links">
        {NAV.map(([id, label]) => (
          <a key={id} className={page === id ? "active" : ""} onClick={() => go(id)}>{label}</a>
        ))}
      </nav>
      <button className="btn btn-primary" onClick={() => go("deteksi")}>Mulai Sekarang</button>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="foot-inner">
        <div>
          <Brand />
          <p className="foot-copy">© 2024 FrescoAI. Precision Freshness Guaranteed.</p>
        </div>
        <div className="foot-links">
          <a>Kebijakan Privasi</a><a>Ketentuan Layanan</a><a>Database Buah</a><a>Hubungi Dukungan</a>
        </div>
        <div className="foot-social"><span><Globe size={16} /></span><span><Share2 size={16} /></span></div>
      </div>
    </footer>
  );
}

/* simple gradient photo placeholder (swap for real Figma assets) */
function Photo({ kind = "mix", style, children }) {
  const grad = {
    mix: "linear-gradient(135deg,#d9ead0,#bcd9b0)",
    apple: "linear-gradient(135deg,#cfe9c4,#8fbf7a)",
    greenapple: "linear-gradient(160deg,#e2f0d6,#9fc888)",
    banana: "linear-gradient(135deg,#fdf3c9,#f3dd7e)",
    mango: "linear-gradient(135deg,#fde6b8,#e9a23b)",
    orange: "linear-gradient(135deg,#dff0e6,#f3b25a)",
    pineapple: "linear-gradient(135deg,#f4f0df,#d9c87f)",
    lime: "linear-gradient(135deg,#eef6d8,#cbe07f)",
  }[kind];
  const emoji = { mix: "🍎🍊🥝", apple: "🍎", greenapple: "🍏", banana: "🍌", mango: "🥭", orange: "🍊", pineapple: "🍍", lime: "🍋" }[kind];
  return (
    <div className="photo" style={{ background: grad, ...style }}>
      <span className="photo-emoji">{emoji}</span>
      {children}
    </div>
  );
}

/* ====================== BERANDA ====================== */
function Beranda({ go }) {
  return (
    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <span className="eyebrow"><BadgeCheck size={13} /> KESEGARAN ALAMI DENGAN AI</span>
          <h1>Deteksi Kelayakan <span className="g">Buah</span> dengan AI</h1>
          <p>Meningkatkan standar kualitas pangan dengan presisi teknologi Computer Vision. Analisis kesegaran, kematangan, dan kelayakan konsumsi dalam hitungan detik.</p>
          <div className="hero-cta">
            <button className="btn btn-primary lg" onClick={() => go("deteksi")}>Mulai Deteksi <ArrowRight size={16} /></button>
            <button className="btn btn-outline lg" onClick={() => go("cara-kerja")}>Lihat Demo</button>
          </div>
        </div>
        <Photo kind="mix" style={{ height: 600, borderRadius: 24 }}>
          <div className="scan-h" />
          <div className="hero-result">
            <span className="hr-check"><CheckCircle2 size={20} /></span>
            <div className="hr-mid"><small>Grade Kualitas</small><strong>Sangat Baik (A+)</strong></div>
            <div className="hr-right"><small>Tingkat Keyakinan</small><strong>99.8%</strong></div>
          </div>
        </Photo>
      </section>

      <section className="band">
        <div className="wrap center-head">
          <h2>Mengapa Memilih FrescoAI?</h2>
          <p className="lead">Kami mengintegrasikan teknologi deep learning tercanggih untuk memastikan rantai pasok buah Anda tetap segar dan berkualitas tinggi.</p>
          <div className="grid-3">
            {[
              [Gauge, "Analisis Cepat", "Dapatkan hasil analisis kualitas buah secara real-time hanya dalam hitungan milidetik setelah pengambilan gambar."],
              [Microscope, "Akurasi Tinggi", "Akurasi deteksi hingga 99% berkat dataset jutaan citra buah yang dikurasi oleh ahli botani dan agrikultur."],
              [MousePointerClick, "Mudah Digunakan", "Antarmuka yang intuitif memungkinkan siapa saja, dari petani hingga konsumen, untuk menggunakan sistem kami dengan mudah."],
            ].map(([Icon, t, d]) => (
              <div className="feature" key={t}>
                <span className="ico-mint"><Icon size={22} /></span>
                <h3>{t}</h3><p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap steps-asym">
        <div className="collage">
          <Photo kind="pineapple" style={{ gridArea: "a", height: 230 }} />
          <Photo kind="apple" style={{ gridArea: "b", height: 300 }} />
          <Photo kind="lime" style={{ gridArea: "c", height: 150 }} />
        </div>
        <div className="steps-list">
          <h2>Cara Kerja Kami</h2>
          {[
            ["1", "Ambil Gambar", "Gunakan kamera smartphone atau integrasikan dengan sistem CCTV gudang Anda untuk mengambil gambar buah."],
            ["2", "Analisis AI", "Algoritma FrescoAI memproses citra untuk mendeteksi cacat visual, tingkat kematangan, dan estimasi masa simpan."],
            ["3", "Laporan Instan", "Terima laporan detail mengenai kualitas dan grade buah secara otomatis dalam format digital yang mudah dibagikan."],
          ].map(([n, t, d]) => (
            <div className="step-row" key={n}>
              <span className="step-num">{n}</span>
              <div><h4>{t}</h4><p>{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className="cta-soft">
          <small>Siap Menjamin Kesegaran?</small>
          <p>Bergabunglah dengan ribuan produsen dan retailer yang telah beralih ke standar kualitas berbasis AI.</p>
          <button className="btn btn-primary lg" onClick={() => go("deteksi")}>Coba Sekarang secara Gratis</button>
        </div>
      </section>
    </main>
  );
}

/* ====================== DETEKSI ====================== */
function Deteksi() {
  const [mode, setMode] = useState("upload");
  const [imageUrl, setImageUrl] = useState(null);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [slowWarning, setSlowWarning] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  // Live detection refs & state
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const intervalRef = useRef(null);
  const isBusyRef = useRef(false);
  const [liveActive, setLiveActive] = useState(false);
  const [liveStatus, setLiveStatus] = useState("idle"); // idle | scanning | done
  const [cameraError, setCameraError] = useState("");

  const [history, setHistory] = useState([]);

  // Bersihkan kamera saat ganti mode atau unmount
  React.useEffect(() => {
    return () => stopCamera();
  }, []);

  const handleFiles = useCallback((files) => {
    const f = files?.[0];
    if (!f || !f.type.startsWith("image/")) return;
    setFile(f); setImageUrl(URL.createObjectURL(f)); setResult(null); setStatus("idle"); setErrorMsg("");
  }, []);

  async function analyze() {
    if (!file) return;
    setStatus("loading"); setErrorMsg(""); setProgress(0); setSlowWarning(false);
    const tick = setInterval(() => setProgress((p) => Math.min(95, p + Math.random() * 18)), 220);
    const warnTimer = setTimeout(() => setSlowWarning(true), 8000);
    try {
      const data = await predictFruit(file);
      clearInterval(tick); clearTimeout(warnTimer);
      setProgress(100); setSlowWarning(false); applyResult(data);
    } catch (err) {
      clearInterval(tick); clearTimeout(warnTimer);
      setSlowWarning(false); setStatus("error");
      if (err.message === "TIMEOUT") {
        setErrorMsg("Server butuh waktu lebih lama. Coba lagi — biasanya request kedua langsung berhasil.");
      } else {
        setErrorMsg("Tidak bisa terhubung ke server AI. Pastikan koneksi internet aktif, lalu coba lagi.");
      }
    }
  }

  function applyResult(data) {
    const conf = Math.round((data.confidence ?? 0) * 100);
    if (data.status === "uncertain") {
      setResult({
        uncertain: true, score: conf,
        fruit: cap((data.fruit || "").trim()),
        advice: data.message || "Model tidak cukup yakin dengan gambar ini. Coba arahkan kamera lebih dekat dengan pencahayaan baik.",
      });
      setStatus("done");
      return;
    }
    const fresh = data.layak !== false && data.status !== "rotten";
    setResult({
      score: fresh ? Math.max(conf, 70) : Math.min(100 - conf, 60),
      fresh, fruit: cap((data.fruit || "Buah").trim()),
      grade: fresh ? "Grade A+" : "Grade C",
      variety: cap((data.fruit || "").trim()) || "Spesimen",
      skin: data.skin_integrity || (fresh ? "Sangat Baik" : "Menurun"),
      color: fresh ? ((data.color_uniformity ?? conf) + "% Cocok") : "Tidak Merata",
      advice: fresh
        ? "Spesimen ini menunjukkan integritas struktural puncak. Konsumsi optimal direkomendasikan dalam 3-5 hari. Simpan di tempat sejuk dan kering (sekitar 4°C) untuk menjaga kesegaran maksimal."
        : "Spesimen menunjukkan tanda penurunan kualitas. Tidak direkomendasikan untuk konsumsi. Pisahkan dari buah segar lainnya untuk mencegah penyebaran.",
    });
    setStatus("done");
    setHistory((h) => [{
      date: today(),
      fruit: cap((data.fruit || "Buah").trim()),
      score: fresh ? Math.max(conf, 70) : Math.min(100 - conf, 60),
      tone: fresh ? "good" : "warn",
      label: fresh ? "Segar" : "Busuk",
      thumb: imageUrl,
    }, ...h].slice(0, 8));
  }

  function demo() { applyResult({ confidence: 0.95, layak: true, status: "fresh", fruit: "apel" }); }
  function reset() { setImageUrl(null); setFile(null); setResult(null); setStatus("idle"); setProgress(0); }

  // ── Live Detection ────────────────────────────────────────
  async function startCamera() {
    setCameraError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 640 }, height: { ideal: 480 } },
      });
      streamRef.current = stream;
      if (videoRef.current) { videoRef.current.srcObject = stream; }
      setLiveActive(true);
      setResult(null);
      // Scan setiap 3 detik
      intervalRef.current = setInterval(captureAndPredict, 3000);
    } catch {
      setCameraError("Kamera tidak bisa diakses. Pastikan izin kamera sudah diberikan di browser.");
    }
  }

  function stopCamera() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    isBusyRef.current = false;
    setLiveActive(false);
    setLiveStatus("idle");
  }

  function captureAndPredict() {
    if (isBusyRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState < 2) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      isBusyRef.current = true;
      setLiveStatus("scanning");
      try {
        const f = new File([blob], "live.jpg", { type: "image/jpeg" });
        const data = await predictFruit(f);
        applyResult(data);
        setLiveStatus("done");
      } catch {
        setLiveStatus("idle");
      } finally {
        isBusyRef.current = false;
      }
    }, "image/jpeg", 0.85);
  }

  function switchMode(m) {
    if (m === mode) return;
    stopCamera();
    reset();
    setMode(m);
  }

  function exportExcel() {
    const wb = XLSX.utils.book_new();

    // Sheet 1: Hasil analisis terakhir
    if (result) {
      const detail = [
        ["DeepFruit — Laporan Analisis Kesegaran Buah"],
        [],
        ["Tanggal Analisis", today()],
        ["Nama Buah", result.fruit || "-"],
        ["Status", result.uncertain ? "Tidak Yakin" : (result.fresh ? "SEGAR" : "BUSUK")],
        ["Skor Kualitas (%)", result.score ?? "-"],
        ["Grade", result.uncertain ? "-" : (result.grade || "-")],
        ["Integritas Kulit", result.uncertain ? "-" : (result.skin || "-")],
        ["Keseragaman Warna", result.uncertain ? "-" : (result.color || "-")],
        ["Wawasan AI", result.advice || "-"],
        [],
        ["* Integritas Kulit & Keseragaman Warna adalah estimasi turunan dari skor model, bukan output terpisah."],
      ];
      const ws1 = XLSX.utils.aoa_to_sheet(detail);
      ws1["!cols"] = [{ wch: 28 }, { wch: 60 }];
      XLSX.utils.book_append_sheet(wb, ws1, "Hasil Analisis");
    }

    // Sheet 2: Riwayat sesi ini
    const riwayatHeader = [["No", "Tanggal", "Buah", "Status", "Skor (%)"]];
    const riwayatRows = history.map((h, i) => [
      i + 1,
      h.date,
      h.fruit,
      h.label || (h.tone === "good" ? "Segar" : "Busuk"),
      h.score,
    ]);
    const ws2 = XLSX.utils.aoa_to_sheet([...riwayatHeader, ...riwayatRows]);
    ws2["!cols"] = [{ wch: 5 }, { wch: 20 }, { wch: 18 }, { wch: 12 }, { wch: 10 }];
    XLSX.utils.book_append_sheet(wb, ws2, "Riwayat");

    const fileName = `DeepFruit_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(wb, fileName);
  }

  return (
    <main className="wrap deteksi">
      <div className="center-head">
        <h1 className="big">Analisis Kualitas Buah</h1>
        <p className="lead">Unggah foto atau gunakan kamera langsung. Mesin neural kami mengidentifikasi kematangan dan kesegaran buah dalam hitungan detik.</p>
      </div>

      {/* Mode toggle */}
      <div className="mode-tabs">
        <button className={"mode-tab" + (mode === "upload" ? " active" : "")} onClick={() => switchMode("upload")}>
          <FileUp size={15} /> Upload Foto
        </button>
        <button className={"mode-tab" + (mode === "live" ? " active" : "")} onClick={() => switchMode("live")}>
          <Camera size={15} /> Live Detection
        </button>
      </div>

      <div className="det-grid">
        {/* Panel kiri */}
        <div className="card pad">

          {/* ── Mode Upload ── */}
          {mode === "upload" && (
            <>
              <div className={"dropzone" + (dragging ? " drag" : "") + (imageUrl ? " has" : "")}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
                onClick={() => !imageUrl && inputRef.current?.click()}>
                {imageUrl ? (
                  <>
                    <img className="preview" src={imageUrl} alt="" />
                    {status === "loading" && <div className="scanline" />}
                    <button className="btn btn-outline sm reset" onClick={(e) => { e.stopPropagation(); reset(); }}><RotateCcw size={14} /> Ganti</button>
                  </>
                ) : (
                  <>
                    <span className="ico-mint big-ico"><FileUp size={30} /></span>
                    <h3>Letakkan gambar di sini</h3>
                    <p>Mendukung format JPG, PNG, dan RAW hingga 20MB.</p>
                    <button className="btn btn-primary" onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}>Pilih dari Perangkat</button>
                  </>
                )}
                <input ref={inputRef} type="file" accept="image/*" hidden onChange={(e) => handleFiles(e.target.files)} />
              </div>
              {(status === "loading" || status === "done") && (
                <div className="progress">
                  <div className="progress-top"><span>{status === "loading" ? "Memindai..." : "Selesai"}</span><strong>{Math.round(progress)}%</strong></div>
                  <div className="bar"><div className="bar-fill" style={{ width: progress + "%" }} /></div>
                  {slowWarning && <p className="slow-warn">⏳ Server sedang bangun dari mode tidur, harap tunggu sebentar...</p>}
                </div>
              )}
              {imageUrl && status !== "loading" && status !== "done" && (
                <button className="btn btn-primary block" onClick={analyze}><ScanSearch size={16} /> Analisis Kesegaran</button>
              )}
              {status === "error" && <div className="error-box">{errorMsg}<button className="link" onClick={demo}>Lihat contoh hasil →</button></div>}
              {!imageUrl && <button className="link demo" onClick={demo}>Belum punya gambar? Lihat contoh hasil →</button>}
            </>
          )}

          {/* ── Mode Live ── */}
          {mode === "live" && (
            <>
              <div className="live-wrap">
                <video ref={videoRef} autoPlay playsInline muted className={"live-video" + (liveActive ? "" : " hidden")} />
                <canvas ref={canvasRef} hidden />
                {!liveActive && (
                  <div className="live-placeholder">
                    <span className="ico-mint big-ico"><Camera size={30} /></span>
                    <h3>Kamera Belum Aktif</h3>
                    <p>Arahkan kamera ke buah. Deteksi berjalan otomatis setiap 3 detik.</p>
                  </div>
                )}
                {liveActive && liveStatus === "scanning" && <div className="scanline" />}
                {liveActive && (
                  <div className="live-badge">
                    <span className="live-dot" /> LIVE
                  </div>
                )}
              </div>
              {cameraError && <div className="error-box" style={{ marginTop: 12 }}>{cameraError}</div>}
              <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                {!liveActive ? (
                  <button className="btn btn-primary block" onClick={startCamera}><Camera size={15} /> Mulai Kamera</button>
                ) : (
                  <button className="btn btn-outline block" onClick={stopCamera}><RotateCcw size={14} /> Stop Kamera</button>
                )}
              </div>
              {liveActive && (
                <p className="live-info">Deteksi otomatis setiap 3 detik • {liveStatus === "scanning" ? "Memindai..." : liveStatus === "done" ? "Hasil diperbarui" : "Menunggu frame..."}</p>
              )}
            </>
          )}
        </div>

        {/* results */}
        <div className="det-right">
          <div className="card pad">
            <div className="score-head">
              <div>
                <span className={"pill " + (result?.uncertain ? "amber" : "mint")}>
                  {!result ? "Menunggu" : result.uncertain ? "Tidak Yakin" : "Analisis Selesai"}
                </span>
                <h2 className="score-title">Hasil Kesegaran</h2>
              </div>
              <div className="score-num"><strong className={result && (result.uncertain || !result.fresh) ? "red" : ""}>{result ? result.score : "--"}%</strong><small>{result?.uncertain ? "KEYAKINAN" : "SKOR KUALITAS"}</small></div>
            </div>
            {(imageUrl || mode === "live") ? (
              <div className="result-img-wrap" style={{ margin: "16px 0", opacity: result && !result.uncertain ? 1 : 0.6 }}>
                {imageUrl
                  ? <img src={imageUrl} alt="Foto buah" className="result-img" />
                  : <div style={{ height: 230, background: "#0d1b2a", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,.4)", fontSize: 13 }}>{liveActive ? "Frame dianalisis dari kamera" : "Kamera belum aktif"}</div>
                }
                {result && !result.uncertain && (
                  <div className="visual-tags">
                    <span className="vt-dark">{result.grade}</span>
                    <span className="vt-light">{result.variety || "Buah"}</span>
                  </div>
                )}
              </div>
            ) : (
              <Photo kind="greenapple" style={{ height: 230, borderRadius: 16, margin: "16px 0", opacity: 0.4 }} />
            )}
            <div className="metrics">
              <div className="metric"><small>Integritas Kulit</small><span className="mv"><CheckCircle2 size={15} /> {result && !result.uncertain ? result.skin : "—"}</span></div>
              <div className="metric"><small>Keseragaman Warna</small><span className="mv"><CheckCircle2 size={15} /> {result && !result.uncertain ? result.color : "—"}</span></div>
            </div>
          </div>

          <div className="card pad">
            <h3 className="wawasan"><Lightbulb size={18} /> Wawasan AI</h3>
            <p className="advice">{result ? result.advice : "Unggah dan analisis gambar buah untuk menerima rekomendasi penyimpanan dan estimasi masa simpan dari model AI."}</p>
            <div className="row-btns">
              <button className="btn btn-primary" onClick={exportExcel} disabled={!result && history.length === 0}>
                <Download size={15} /> Ekspor Excel
              </button>
            </div>
            {result && !result.uncertain && (
              <p className="estimate-note">* Skor utama berasal dari model AI (segar/busuk). Integritas kulit & keseragaman warna adalah estimasi turunan dari skor tersebut.</p>
            )}
          </div>
        </div>
      </div>

      <section className="riwayat">
        <h2 className="center-only">Riwayat</h2>
        {history.length === 0 ? (
          <p className="hist-empty">Belum ada riwayat. Lakukan analisis buah untuk mulai mencatat.</p>
        ) : (
          <div className="grid-3">
            {history.map((h, i) => (
              <div className="hist" key={i}>
                {h.thumb
                  ? <img src={h.thumb} alt={h.fruit} className="hist-thumb" />
                  : <div className={"hist-dot " + (h.tone === "warn" ? "red" : "green")} />
                }
                <div className="hist-body">
                  <small>{h.date}</small>
                  <strong>{h.fruit}</strong>
                  <span className={"hist-label " + (h.tone === "warn" ? "red" : "green")}>{h.label}</span>
                </div>
                <span className={"hist-score " + (h.tone === "warn" ? "red" : "green")}>{h.score}%</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

/* ====================== CARA KERJA ====================== */
function CaraKerja({ go }) {
  return (
    <main className="wrap">
      <div className="center-head">
        <h1 className="big">Mengungkap Kesegaran Melalui Presisi AI</h1>
        <p className="lead">Hasil optimal memerlukan komponen inti ini untuk memastikan presisi AI.</p>
      </div>

      <div className="grid-3 numbered">
        {[
          [FileUp, "1", "Unggah", "Ambil atau unggah foto buah Anda dengan kualitas tinggi. Sistem kami mendukung berbagai format untuk fleksibilitas maksimal."],
          [ScanSearch, "2", "Analisis", "Model AI kami yang dilatih khusus memindai varians warna, tekstur permukaan, dan indikator kematangan dalam hitungan milidetik."],
          [BadgeCheck, "3", "Hasil", "Dapatkan laporan kualitas komprehensif dengan Grade (A-C), estimasi masa simpan, dan profil nutrisi mendetail."],
        ].map(([Icon, n, t, d]) => (
          <div className="num-step" key={n}>
            <div className="num-ico"><span className="ico-mint round"><Icon size={24} /></span><span className="num-badge">{n}</span></div>
            <h3>{t}</h3><p>{d}</p>
          </div>
        ))}
      </div>

      <div className="viz">
        <Photo kind="greenapple" style={{ height: 300, borderRadius: 16, flex: "none", width: "46%" }} />
        <div className="viz-body">
          <h2>Pemindaian Kualitas Real-time</h2>
          <div className="viz-acc"><span className="ring" /><div><strong>98.4% Akurasi Deteksi</strong><p>Diverifikasi oleh 50.000+ sampel bersertifikat</p></div></div>
          <div className="status-box"><small>STATUS</small><span><CircleDot size={12} className="blink" /> Analisis Mendalam Sedang Berlangsung...</span></div>
        </div>
      </div>

      <div className="center-head" style={{ marginTop: 64 }}>
        <h1 className="big">Apa Saja yang Dibutuhkan?</h1>
        <p className="lead">Hasil optimal memerlukan komponen inti ini untuk memastikan presisi AI.</p>
      </div>
      <div className="grid-4">
        {[
          [Camera, "Kamera Resolusi Tinggi", "Minimal 12MP direkomendasikan untuk menangkap tekstur permukaan yang halus dan gradasi warna."],
          [Wifi, "Koneksi Internet Stabil", "Diperlukan untuk sinkronisasi data real-time dan pemrosesan cloud yang berat."],
          [Sun, "Pencahayaan Cukup", "Cahaya alami atau lampu ruangan yang terang mencegah bayangan yang dapat mengganggu analisis kematangan."],
          [BrainCircuit, "Model AI Kami", "Akses ke inti kepemilikan FrescoAI untuk analitik buah paling akurat di dunia."],
        ].map(([Icon, t, d]) => (
          <div className="req" key={t}><span className="ico-blue"><Icon size={20} /></span><h4>{t}</h4><p>{d}</p></div>
        ))}
      </div>

      <div className="cta-dark">
        <h2>Siap untuk mulai memindai?</h2>
        <p>Bergabunglah dengan ribuan produsen dan konsumen yang sadar kualitas menggunakan FrescoAI setiap hari.</p>
        <div className="hero-cta center">
          <button className="btn btn-primary lg" onClick={() => go("deteksi")}>Buka Dashboard</button>
          <button className="btn btn-outline-light lg">Lihat Database</button>
        </div>
      </div>
    </main>
  );
}

/* ====================== PANDUAN ====================== */
function Panduan() {
  const fruits = [
    ["Apel", "apple", ["Kulit kencang dan halus", "Warna cerah dan seragam", "Berat terasa padat untuk ukurannya"], ["Tekstur lunak atau berpasir", "Memar atau bercak gelap", "Permukaan kulit berlubang"]],
    ["Pisang", "banana", ["Kulit kuning cerah", "Leher batang utuh", "Kencang saat disentuh"], ["Area lunak hitam besar", "Cairan keluar", "Jamur di dasar batang"]],
    ["Mangga", "mango", ["Sedikit empuk saat ditekan", "Aroma buah di pangkal batang", "Bentuk penuh dan berisi"], ["Kulit sangat berkerut", "Bau asam atau fermentasi", "Daging bagian dalam keabu-abuan"]],
    ["Jeruk", "orange", ["Berat untuk ukurannya", "Kulit kencang dan tipis", "Tidak ada bintik lunak yang terlihat"], ["Jamur putih atau biru", "Terasa kenyal atau kosong", "Ujung batang berubah warna"]],
  ];
  return (
    <main className="wrap">
      <div className="panduan-hero">
        <h1 className="big left">Ilmu Pengetahuan Kesegaran</h1>
        <p className="lead left">Memahami indikator visual kualitas buah membantu meminimalkan limbah dan memastikan nilai gizi puncak. Panduan berbasis AI kami mengidentifikasi penanda kematangan utama untuk hasil bumi favorit Anda.</p>
        <div className="badges"><span className="pill mint"><BadgeCheck size={13} /> Panduan Edukasi</span><span className="pill mint"><BrainCircuit size={13} /> Metrik Terlatih AI</span></div>
      </div>

      <div className="grid-4">
        {fruits.map(([name, kind, fresh, rot]) => (
          <div className="card fruit-card" key={name}>
            <Photo kind={kind} style={{ height: 200, borderRadius: "12px 12px 0 0" }} />
            <div className="fc-body">
              <div className="fc-title"><h3>{name}</h3><Leaf size={18} className="g-ico" /></div>
              <h5 className="ok"><CheckCircle2 size={15} /> Indikator Segar</h5>
              <ul>{fresh.map((x) => <li key={x}>{x}</li>)}</ul>
              <h5 className="bad"><AlertTriangle size={15} /> Tanda Pembusukan</h5>
              <ul className="bad-list">{rot.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>

      <div className="cta-green">
        <div>
          <h2>Butuh analisis lebih mendalam?</h2>
          <p>Aplikasi seluler kami menggunakan simulasi analisis spektral melalui kamera Anda untuk mendeteksi pembusukan internal sebelum terlihat oleh mata manusia. Dapatkan grade kualitas yang presisi dalam hitungan detik.</p>
        </div>
        <div className="row-btns">
          <button className="btn btn-white">Unduh Aplikasi</button>
          <button className="btn btn-outline-light">Pelajari Lebih Lanjut</button>
        </div>
      </div>
    </main>
  );
}

/* ---------- helpers ---------- */
function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function today() { return new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); }
function guessKind(f = "") { f = f.toLowerCase(); if (f.includes("banana") || f.includes("pisang")) return "banana"; if (f.includes("orange") || f.includes("jeruk")) return "orange"; if (f.includes("mango") || f.includes("mangga")) return "mango"; return "apple"; }
