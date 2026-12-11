/* ===== Data dummy ===== */
// hari: 1 = Senin ... 7 = Minggu
const kelas = [
  { id: 1, nama: "Kearifan Lokal dan Transformasi Digital (3A)", kode: "KLD301", prodi: "Sarjana Informatika", periode: "2026 Ganjil",
    dosen: ["Andi Prasetyo, S.Kom., M.M"], jadwal: [{ hari: 3, mulai: "13:00", selesai: "14:30", mode: "Hybrid" }], sesi: 14, hadir: 0, total: 16 },
  { id: 2, nama: "Jaringan Komputer (3A)", kode: "JKN302", prodi: "Sarjana Informatika", periode: "2026 Ganjil",
    dosen: ["Rina Wulandari, S.T., M.Kom", "Dosen Pendamping"], jadwal: [{ hari: 1, mulai: "13:00", selesai: "15:00", mode: "Hybrid" }], sesi: 14, hadir: 0, total: 16 },
  { id: 3, nama: "Sistem Operasi (3A)", kode: "SOP303", prodi: "Sarjana Informatika", periode: "2026 Ganjil",
    dosen: ["Hasan Maulana, S.Kom., M.Si.", "Dosen Pendamping"], jadwal: [{ hari: 2, mulai: "13:00", selesai: "15:00", mode: "Hybrid" }], sesi: 14, hadir: 0, total: 16 },
  { id: 4, nama: "Pemrograman Visual (3A)", kode: "PVS304", prodi: "Sarjana Informatika", periode: "2026 Ganjil",
    dosen: ["Maya Anggraini, M.Kom"], jadwal: [{ hari: 1, mulai: "08:00", selesai: "11:00", mode: "Hybrid" }], sesi: 14, hadir: 0, total: 16 },
  { id: 5, nama: "Statistika dan Probabilitas (3A)", kode: "STP305", prodi: "Sarjana Informatika", periode: "2026 Ganjil",
    dosen: ["Dewi Kartika, S.Si., M.Stat"], jadwal: [{ hari: 4, mulai: "10:00", selesai: "12:00", mode: "Tatap Muka" }], sesi: 14, hadir: 0, total: 16 },
  { id: 6, nama: "Pengembangan Web (3A)", kode: "PWB306", prodi: "Sarjana Informatika", periode: "2026 Ganjil",
    dosen: ["Fajar Nugroho, S.T., M.T."], jadwal: [{ hari: 4, mulai: "08:00", selesai: "09:40", mode: "Online" }], sesi: 14, hadir: 0, total: 16 },
];

const tugas = [
  { id: 1, judul: "Tugas - Sesi #2", kelasId: 6, batas: "2026-10-08T07:00" },
  { id: 2, judul: "Tugas - Sesi #5", kelasId: 6, batas: "2026-11-05T12:00" },
  { id: 3, judul: "Tugas - Sesi #10", kelasId: 5, batas: "2026-12-03T07:00" },
  { id: 4, judul: "Kuis - Sesi #13", kelasId: 4, batas: "2026-12-09T10:00" },
  { id: 5, judul: "Laporan Praktikum", kelasId: 2, batas: "2026-12-12T23:59" },
  { id: 6, judul: "Tugas Besar Sistem Operasi", kelasId: 3, batas: "2026-12-20T23:59" },
];

/* ===== Util ===== */
const NAMA_HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
const SINGKAT = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const BULAN_PENDEK = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

const $ = (id) => document.getElementById(id);
const today = new Date();

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function isoDay(d) { const x = d.getDay(); return x === 0 ? 7 : x; }
function pad(n) { return String(n).padStart(2, "0"); }
function kelasById(id) { return kelas.find((k) => k.id === id); }

// Senin pada minggu ini
function mondayOf(d) {
  const m = new Date(d);
  m.setHours(0, 0, 0, 0);
  m.setDate(m.getDate() - (isoDay(d) - 1));
  return m;
}
const monday = mondayOf(today);
const weekDates = Array.from({ length: 7 }, (_, i) => {
  const d = new Date(monday);
  d.setDate(monday.getDate() + i);
  return d;
});

let selectedDay = isoDay(today);

/* ===== Jadwal minggu ini ===== */
function renderToday() {
  $("todayLabel").textContent = `Hari ini: ${today.getDate()} ${BULAN[today.getMonth()]} ${today.getFullYear()}`;
}

function renderWeek() {
  $("weekStrip").innerHTML = weekDates.map((d, i) => {
    const hari = i + 1;
    const has = kelas.some((k) => k.jadwal.some((j) => j.hari === hari));
    const cls = ["day", has ? "has" : "", hari === selectedDay ? "selected" : ""].join(" ");
    return `<button class="${cls}" data-day="${hari}" aria-label="${NAMA_HARI[i]} ${d.getDate()}">
      <span>${SINGKAT[i]}</span><span class="num">${pad(d.getDate())}</span><span class="dot"></span>
    </button>`;
  }).join("");

  document.querySelectorAll(".day").forEach((el) =>
    el.addEventListener("click", () => {
      selectedDay = Number(el.dataset.day);
      renderWeek();
      renderDayList();
    })
  );
}

function renderDayList() {
  const items = [];
  kelas.forEach((k) => k.jadwal.forEach((j) => { if (j.hari === selectedDay) items.push({ k, j }); }));
  items.sort((a, b) => a.j.mulai.localeCompare(b.j.mulai));

  $("dayList").innerHTML = items.length
    ? items.map(({ k, j }) => `
      <div class="day-item">
        <h3>${esc(k.nama)}</h3>
        <div class="meta">
          <span>📖 Sesi ${k.sesi}</span>
          <span>🕗 ${j.mulai} - ${j.selesai} WITA</span>
          <span>📍 ${esc(j.mode)}</span>
        </div>
      </div>`).join("")
    : `<p class="empty">Tidak ada jadwal kuliah pada ${NAMA_HARI[selectedDay - 1]}.</p>`;
}

/* ===== Tugas ===== */
function formatBatas(iso) {
  const d = new Date(iso);
  return `Batas: ${d.getDate()} ${BULAN_PENDEK[d.getMonth()]} ${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())} WITA`;
}

function renderTasks() {
  const sorted = [...tugas].sort((a, b) => new Date(a.batas) - new Date(b.batas));
  $("taskCount").textContent = sorted.length;
  $("taskList").innerHTML = sorted.map((t) => {
    const diff = (new Date(t.batas) - today) / 86400000;
    const status = diff < 0 ? "" : diff <= 3 ? "soon" : "ok";
    return `<li class="task">
      <div class="task__icon">📝</div>
      <div>
        <div class="task__title">${esc(t.judul)}</div>
        <div class="task__course">${esc(kelasById(t.kelasId).nama)}</div>
        <div class="task__due ${status}">${formatBatas(t.batas)}</div>
      </div>
    </li>`;
  }).join("");
}

/* ===== Kelas akademik ===== */
function renderClasses() {
  const q = $("searchInput").value.trim().toLowerCase();
  const periode = $("periodSelect").value;
  const list = kelas.filter((k) =>
    k.periode === periode &&
    (!q || k.nama.toLowerCase().includes(q) || k.kode.toLowerCase().includes(q) || k.dosen.some((d) => d.toLowerCase().includes(q)))
  );

  $("subtitle").textContent = `Anda memiliki ${kelas.filter((k) => k.periode === periode).length} kelas sesuai jadwal perkuliahan pada periode ini`;

  $("classGrid").innerHTML = list.length ? list.map((k) => {
    const j = k.jadwal[0];
    const persen = Math.round((k.hadir / k.total) * 100);
    const lain = k.dosen.length > 1 ? ` <a href="#">dan ${k.dosen.length - 1} lainnya</a>` : "";
    const isToday = k.jadwal.some((x) => x.hari === isoDay(today));
    return `<article class="class-card ${isToday ? "today" : ""}">
      <h3>${esc(k.nama)}</h3>
      <div class="prodi">${esc(k.prodi)}</div>
      <div class="type">Jenis kelas tidak tersedia</div>
      <div class="row">👤 <span>${esc(k.dosen[0])}${lain}</span></div>
      <div class="row">📅 <span>${NAMA_HARI[j.hari - 1]}, ${j.mulai} - ${j.selesai} WITA</span></div>
      <div class="attend">
        <div class="attend__top"><span>Kehadiran: ${k.hadir} dari ${k.total} sesi</span><span>${persen}%</span></div>
        <div class="bar"><i style="width:${persen}%"></i></div>
      </div>
    </article>`;
  }).join("") : `<p class="no-result">Kelas tidak ditemukan.</p>`;
}

/* ===== Interaksi ===== */
$("searchInput").addEventListener("input", renderClasses);
$("periodSelect").addEventListener("change", renderClasses);
$("closeBanner").addEventListener("click", () => $("appBanner").classList.add("hide"));
$("closeToast").addEventListener("click", () => $("toast").classList.add("hide"));

document.querySelectorAll(".tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const akademik = tab.dataset.tab === "akademik";
    $("tabAkademik").hidden = !akademik;
    $("tabPersonal").hidden = akademik;
  })
);

/* ===== Init ===== */
renderToday();
renderWeek();
renderDayList();
renderTasks();
renderClasses();
