/* Nilai Ekstrakurikuler — modul tambahan
   SMPI Al Azhar 51 IIBS Karanganyar

   Berkas ini berdiri sendiri dan menempel pada app.js lewat window.EKSKUL_API.
   Gaya tampilannya disuntikkan sendiri di bawah, jadi index.html tidak perlu diubah
   selain menambahkan satu baris <script src="nilai.js?v=1"></script> sesudah app.js.
*/
(function () {
  "use strict";

  const A = () => window.EKSKUL_API;
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g,
    c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------------------------------------------------------- gaya */
  const GAYA = `
.nl-kop{display:grid;gap:4px}
.nl-kop h2{font-size:17px;color:var(--brand-deep)}
.nl-seg{display:inline-flex;background:var(--surface-2);padding:3px;border-radius:10px;gap:3px}
.nl-seg button{border:0;background:transparent;padding:7px 14px;border-radius:8px;font-weight:600;
  font-size:13px;color:var(--fg-muted);cursor:pointer;white-space:nowrap}
.nl-seg button[aria-pressed="true"]{background:var(--surface);color:var(--brand-deep);box-shadow:var(--shadow)}
.nl-massal{display:grid;gap:10px;grid-template-columns:minmax(0,1fr) auto;align-items:end;
  padding:14px 16px;border-top:1px solid var(--line);background:var(--surface-2)}
@media (max-width:620px){.nl-massal{grid-template-columns:1fr}.nl-massal .btn{width:100%}}
.nl-baris{display:grid;gap:10px;padding:12px 16px;border-top:1px solid var(--line);
  grid-template-columns:minmax(0,1.1fr) auto minmax(0,1.4fr)}
@media (max-width:860px){.nl-baris{grid-template-columns:1fr}}
.nl-baris:first-child{border-top:0}
.nl-siapa b{display:block;font-size:14.5px;font-weight:600}
.nl-siapa small{color:var(--fg-muted);font-size:12px}
.nl-abcde{display:flex;gap:4px;background:var(--surface-2);padding:3px;border-radius:10px;height:max-content}
.nl-abcde button{width:32px;height:30px;border:0;border-radius:7px;background:transparent;
  font-weight:800;font-size:13px;color:var(--fg-muted);cursor:pointer}
.nl-abcde button:hover{background:var(--surface)}
.nl-abcde button[aria-pressed="true"]{color:#fff}
.nl-abcde button.g-A[aria-pressed="true"]{background:#157A58}
.nl-abcde button.g-B[aria-pressed="true"]{background:#2E7CB8}
.nl-abcde button.g-C[aria-pressed="true"]{background:#9A6B10}
.nl-abcde button.g-D[aria-pressed="true"]{background:#C2612B}
.nl-abcde button.g-E[aria-pressed="true"]{background:#B5362A}
.nl-isi{display:grid;gap:6px;min-width:0}
.nl-isi input{font-size:13.5px}
.nl-desk{font-size:12.5px;color:var(--fg-muted);line-height:1.55;background:var(--surface-2);
  border-radius:8px;padding:8px 10px;min-height:20px}
.nl-desk.kosong{font-style:italic;opacity:.75}
.nl-statistik{display:flex;flex-wrap:wrap;gap:7px;align-items:center}
.nl-chip{border-radius:999px;padding:3px 10px;font-size:11.5px;font-weight:700}
.nl-chip.g-A{background:#E1F3EC;color:#157A58}
.nl-chip.g-B{background:#E3EFF9;color:#2E7CB8}
.nl-chip.g-C{background:#FBF1DC;color:#9A6B10}
.nl-chip.g-D{background:#FBEADF;color:#C2612B}
.nl-chip.g-E{background:#FAE7E4;color:#B5362A}
.nl-chip.g-0{background:var(--surface-2);color:var(--fg-muted)}
.nl-tabel td .nl-d{white-space:normal;min-width:280px;display:block;font-size:12.5px;color:var(--fg-muted)}
.nl-tabel td .nl-n{white-space:normal;min-width:150px;display:block}
.nl-salin{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px 16px;
  border-top:1px solid var(--line);background:var(--surface-2)}
.nl-salin .note{margin-left:auto}
.nl-bantuan{display:flex;gap:11px;align-items:flex-start;padding:14px 16px;
  border-top:1px solid var(--line);background:var(--brand-wash);color:var(--brand-deep)}
.nl-bantuan svg{width:19px;height:19px;flex:none;margin-top:1px}
.nl-bantuan b{font-size:13.5px;display:block}
.nl-bantuan p{margin:3px 0 0;font-size:12.5px;line-height:1.6;color:var(--fg)}
`;

  function pasangGaya() {
    if ($("#nl-gaya")) return;
    const el = document.createElement("style");
    el.id = "nl-gaya";
    el.textContent = GAYA;
    document.head.appendChild(el);
  }

  /* ------------------------------------------------- nama ekskul in English */
  const EN = {
    "Basket": "Basketball",
    "Coding": "Coding",
    "Craft": "Craft",
    "Desain Grafis": "Graphic Design",
    "Jurnalistik": "Journalism",
    "Karya Ilmiah Remaja": "Youth Scientific Research",
    "Konten Kreator": "Content Creation",
    "Mini Soccer": "Mini Soccer",
    "PMR": "Youth Red Cross (PMR)",
    "Sinematografi": "Cinematography",
    "Berkuda": "Horse Riding",
    "Memanah": "Archery",
    "Berenang": "Swimming",
    "Literasi": "Literacy",
    "ASBD": "ASBD"
  };
  function ekskulEN(nama) { return EN[nama] || nama; }

  /* --------------------------------------------------------- deskripsi auto */
  /* Tiga varian per nilai supaya satu kelompok tidak berbunyi seragam.
     Varian dipilih dari id murid, jadi anak yang sama selalu dapat kalimat yang sama. */
  const TEMPLAT = {
    A: [
      "Shows excellent mastery of {m} in {e}. Takes part with consistent enthusiasm and sets a strong example for friends.",
      "Demonstrates outstanding skill in {m}. Attends {e} diligently and applies every instruction with care and confidence.",
      "Has an excellent command of {m} in {e}, works independently, and willingly helps friends who are still learning."
    ],
    B: [
      "Shows good mastery of {m} in {e} and takes an active part in most sessions.",
      "Understands {m} well and follows {e} with good discipline. Steady practice will bring this to an excellent level.",
      "Has a good grasp of {m}. Joins {e} with a positive attitude and responds well to guidance from the coach."
    ],
    C: [
      "Has a fair understanding of {m} in {e}. More regular practice is needed to strengthen the basics.",
      "Grasps the basics of {m} adequately, and is encouraged to take a more active part in {e} sessions.",
      "Shows satisfactory progress in {m}. With closer attention during {e} practice, the result will improve."
    ],
    D: [
      "Still needs guidance to master {m} in {e}. Regular attendance and extra practice are strongly encouraged.",
      "Understanding of {m} is still limited. Needs consistent support from the coach to build the basic skills.",
      "Requires improvement in {m}. Encouraged to join {e} more regularly and practise the fundamentals."
    ],
    E: [
      "Has not yet shown mastery of {m} in {e}. Needs close guidance and far more consistent participation.",
      "Participation in {e} has been minimal, so {m} has not been mastered. Needs serious attention and support.",
      "Has not reached the basic competency in {m}. Regular attendance and intensive guidance are needed."
    ]
  };
  /* Dipakai saat materi belum diisi — kalimat tetap utuh tanpa menyebut materi. */
  const TANPA_MATERI = {
    A: "Shows excellent skill and consistent enthusiasm throughout the {e} programme, and sets a strong example for friends.",
    B: "Takes an active part in {e} with good discipline and shows steady progress across the programme.",
    C: "Takes part in {e} fairly well. More regular practice is needed to strengthen the basics.",
    D: "Still needs guidance throughout the {e} programme. Regular attendance and extra practice are strongly encouraged.",
    E: "Has not yet shown the basic competency expected in {e}. Needs close guidance and far more consistent participation."
  };

  function varian(muridId, jumlah) {
    var h = 0;
    const s = String(muridId || "");
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100000;
    return h % jumlah;
  }

  /** Merangkai deskripsi rapor dalam bahasa Inggris dari nilai + materi. */
  function buatDeskripsi(nilai, materi, namaEkskul, muridId) {
    if (!nilai) return "";
    const e = ekskulEN(namaEkskul);
    const m = String(materi || "").trim();
    if (!m) return (TANPA_MATERI[nilai] || "").replace(/\{e\}/g, e);
    const daftar = TEMPLAT[nilai] || [];
    if (!daftar.length) return "";
    return daftar[varian(muridId, daftar.length)]
      .replace(/\{m\}/g, m)
      .replace(/\{e\}/g, e);
  }

  /* ------------------------------------------------------------------ state */
  const HURUF = ["A", "B", "C", "D", "E"];
  let nState = {
    tampilan: "input",      // "input" | "kelas"
    program: "daily",
    groupId: null,
    semester: "1",
    kelas: null,
    sabtuEkskul: "Berkuda",
    materiKetik: null      // null = ikuti data tersimpan; string = sedang disunting
  };
  const ubah = new Map();   // kunci -> {groupId,muridId,semester,nilai,materi,deskripsi}

  function kunci(gid, mid, sem) { return gid + "|" + mid + "|" + sem; }

  /* Kelompok Sabtu memuat lima kegiatan sekaligus (Berkuda, Memanah, ...), jadi
     nilainya disimpan per kegiatan: id kelompok digabung nama kegiatannya. */
  function idSimpan(g, kegiatan) {
    return g.program === "sabtu" ? g.id + "::" + (kegiatan || nState.sabtuEkskul) : g.id;
  }
  function namaKegiatan(g, kegiatan) {
    return g.program === "sabtu" ? (kegiatan || nState.sabtuEkskul) : g.ekskul;
  }
  /* Materi kelompok: yang sedang diketik kalau ada, kalau tidak ambil dari baris
     yang sudah tersimpan — sehingga kotaknya terisi sendiri saat halaman dibuka lagi. */
  function materiKelompok(gid, anggota, sem) {
    if (nState.materiKetik !== null) return nState.materiKetik;
    for (var i = 0; i < anggota.length; i++) {
      const v = nilaiOf(gid, anggota[i].id, sem);
      if (v.materi) return v.materi;
    }
    return "";
  }

  function daftarSabtu() {
    const e = A().data.ekskulSabtu;
    return (Array.isArray(e) && e.length) ? e : ["Berkuda", "Memanah", "Berenang", "Literasi", "ASBD"];
  }

  /** Nilai satu murid: perubahan yang belum terkirim menang atas data server. */
  function nilaiOf(gid, mid, sem) {
    const k = kunci(gid, mid, sem);
    if (ubah.has(k)) return ubah.get(k);
    const baris = (A().nilai || []).find(n =>
      n.groupId === gid && n.muridId === mid && String(n.semester) === String(sem));
    return baris ? { nilai: baris.nilai || "", materi: baris.materi || "", deskripsi: baris.deskripsi || "" }
                 : { nilai: "", materi: "", deskripsi: "" };
  }

  /* ------------------------------------------------------------- tampilan */
  function view() {
    pasangGaya();
    const api = A();
    const groups = api.data.kelompok.filter(g => g.program === nState.program);
    if (!groups.length) return api.emptyBox("Belum ada kelompok", "Data kelompok ekskul belum termuat.");
    if (!nState.groupId || !groups.some(g => g.id === nState.groupId)) nState.groupId = groups[0].id;

    const atas = `
    <section class="card"><div class="card-b" style="display:grid;gap:14px">
      <div class="nl-seg" role="group" aria-label="Tampilan">
        <button data-nl-tampil="input" aria-pressed="${nState.tampilan === "input"}">Isi per ekskul</button>
        <button data-nl-tampil="kelas" aria-pressed="${nState.tampilan === "kelas"}">Rekap per kelas</button>
      </div>
      ${nState.tampilan === "input" ? kontrolInput(groups) : kontrolKelas()}
    </div></section>`;

    return atas + (nState.tampilan === "input" ? panelInput() : panelKelas());
  }

  function kontrolInput(groups) {
    return `<div class="filters" style="grid-template-columns:repeat(auto-fit,minmax(190px,1fr))">
      <div class="field"><label for="nl-prog">Program</label>
        <select id="nl-prog">
          <option value="daily"${nState.program === "daily" ? " selected" : ""}>Ekskul pilihan (Senin–Jumat sore)</option>
          <option value="sabtu"${nState.program === "sabtu" ? " selected" : ""}>Ekskul Sabtu</option></select></div>
      <div class="field"><label for="nl-grp">${nState.program === "daily" ? "Kelompok ekskul" : "Kelas"}</label>
        <select id="nl-grp">${groups.map(g =>
          `<option value="${g.id}"${g.id === nState.groupId ? " selected" : ""}>${esc(g.judul)}</option>`).join("")}</select></div>
      ${nState.program === "sabtu" ? `<div class="field"><label for="nl-keg">Kegiatan Sabtu</label>
        <select id="nl-keg">${daftarSabtu().map(e =>
          `<option value="${esc(e)}"${e === nState.sabtuEkskul ? " selected" : ""}>${esc(e)}</option>`).join("")}</select></div>` : ""}
      <div class="field"><label for="nl-sem">Semester</label>
        <select id="nl-sem">
          <option value="1"${nState.semester === "1" ? " selected" : ""}>Semester 1</option>
          <option value="2"${nState.semester === "2" ? " selected" : ""}>Semester 2</option></select></div>
    </div>`;
  }

  function kontrolKelas() {
    const api = A();
    const kelas = [...new Set(api.data.murid.map(m => m.kelas))].sort();
    if (!nState.kelas || kelas.indexOf(nState.kelas) < 0) nState.kelas = kelas[0];
    return `<div class="filters" style="grid-template-columns:repeat(auto-fit,minmax(190px,1fr))">
      <div class="field"><label for="nl-kls">Kelas</label>
        <select id="nl-kls">${kelas.map(k =>
          `<option value="${k}"${k === nState.kelas ? " selected" : ""}>${k}</option>`).join("")}</select></div>
      <div class="field"><label for="nl-sem2">Semester</label>
        <select id="nl-sem2">
          <option value="1"${nState.semester === "1" ? " selected" : ""}>Semester 1</option>
          <option value="2"${nState.semester === "2" ? " selected" : ""}>Semester 2</option></select></div>
    </div>
    <p class="note">Rekap ini mengikuti urutan nama pada rapor, siap disalin ke kolom Extracurricular di Homeroom Report.</p>`;
  }

  /* ------------------------------------------------------ tampilan: input */
  function panelInput() {
    const api = A();
    const g = api.kel.get(nState.groupId);
    const ang = api.anggotaOf(g.id);
    const sem = nState.semester;
    const gid = idSimpan(g);
    const keg = namaKegiatan(g);

    const hitung = { A: 0, B: 0, C: 0, D: 0, E: 0, kosong: 0 };
    ang.forEach(m => {
      const v = nilaiOf(gid, m.id, sem);
      if (v.nilai && hitung[v.nilai] != null) hitung[v.nilai]++; else hitung.kosong++;
    });
    const materiGrup = materiKelompok(gid, ang, sem);

    return `<section class="card">
      <div class="card-h">
        <div class="nl-kop">
          <h2>${esc(g.judul)}${g.program === "sabtu" ? " &middot; " + esc(keg) : ""} &middot; Semester ${sem}</h2>
          <span class="sub">Nilai dilaporkan sebagai ${esc(ekskulEN(keg))} pada rapor</span>
        </div>
      </div>
      <div class="card-b">
        <div class="nl-statistik">
          ${HURUF.map(h => `<span class="nl-chip g-${h}">${h} ${hitung[h]}</span>`).join("")}
          <span class="nl-chip g-0">Belum dinilai ${hitung.kosong}</span>
          <span class="note" style="margin-left:auto">${ang.length} murid</span>
        </div>
      </div>

      <div class="nl-massal">
        <div class="field">
          <label for="nl-mm">Materi yang dikuasai &mdash; satu materi untuk seluruh kelompok</label>
          <input type="text" id="nl-mm" value="${esc(materiGrup)}"
            placeholder="Misal: basic dribbling and shooting technique">
          <p class="note" style="margin:2px 0 0">Tulis dalam bahasa Inggris. Materi ini dipakai di deskripsi rapor semua murid di kelompok ini.</p>
        </div>
        <button class="btn" id="nl-mm-ok">Simpan materi</button>
      </div>

      <div class="mlist">
        ${ang.map(m => barisMurid(g, m, sem)).join("")}
      </div>

      <div class="nl-salin">
        <button class="btn gold" id="nl-simpan">Simpan nilai</button>
        <button class="btn ghost" id="nl-salin-grup">Salin 3 kolom rapor</button>
        <button class="btn ghost" id="nl-csv">Unduh CSV</button>
        <span class="note">${ubah.size ? ubah.size + " perubahan belum tersimpan" : "Semua tersimpan"}</span>
      </div>

      <div class="nl-bantuan">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="7.8" r="1.2" fill="currentColor"/></svg>
        <div>
          <b>Ada murid yang tidak ada di daftar?</b>
          <p>Daftar ini mengikuti data pendaftaran ekskul. Bila ada murid yang pindah ekskul
          tanpa konfirmasi, atau ada nama yang seharusnya tidak di sini, jangan dipaksakan dinilai —
          hubungi <b>Pak Lukhi</b>, Koordinator Kemuridan, agar datanya dibetulkan dulu.
          Nilai yang sudah diisi tetap aman.</p>
        </div>
      </div>
    </section>`;
  }

  function barisMurid(g, m, sem) {
    const v = nilaiOf(idSimpan(g), m.id, sem);
    const d = v.nilai ? buatDeskripsi(v.nilai, v.materi, namaKegiatan(g), m.id) : "";
    return `<div class="nl-baris" data-nl-m="${m.id}">
      <div class="nl-siapa"><b>${esc(m.nama)}</b><small>${esc(m.kelas)}</small></div>
      <div class="nl-abcde">${HURUF.map(h =>
        `<button class="g-${h}" data-nl-nilai="${h}" aria-pressed="${v.nilai === h}" title="Nilai ${h}">${h}</button>`).join("")}</div>
      <div class="nl-isi">
        <div class="nl-desk${d ? "" : " kosong"}">${d ? esc(d) : "Deskripsi muncul otomatis setelah nilai dipilih."}</div>
      </div>
    </div>`;
  }

  /* ------------------------------------------------------ tampilan: kelas */
  function panelKelas() {
    const api = A();
    const sem = nState.semester;
    const murid = api.data.murid
      .filter(m => m.kelas === nState.kelas)
      .sort((a, b) => a.nama.localeCompare(b.nama));

    const baris = murid.map(m => {
      const isi = [];
      api.data.kelompok
        .filter(g => (g.anggota || []).indexOf(m.id) >= 0)
        .forEach(g => {
          const kegiatan = g.program === "sabtu" ? daftarSabtu() : [g.ekskul];
          kegiatan.forEach(keg => {
            const v = nilaiOf(idSimpan(g, keg), m.id, sem);
            if (!v.nilai) return;
            isi.push({
              ekskul: ekskulEN(keg),
              nilai: v.nilai,
              materi: v.materi || "",
              deskripsi: buatDeskripsi(v.nilai, v.materi, keg, m.id)
            });
          });
        });
      return { m, isi };
    });

    const adaIsi = baris.some(b => b.isi.length);
    const maks = Math.max(1, ...baris.map(b => b.isi.length));

    return `<section class="card">
      <div class="card-h"><h2>Kelas ${esc(nState.kelas)} &middot; Semester ${sem}</h2>
        <span class="sub">${murid.length} murid${adaIsi ? " · paling banyak " + maks + " ekskul per murid" : ""}</span></div>
      ${adaIsi ? `<div class="tw"><table class="nl-tabel"><thead><tr>
          <th>Student</th><th>Extracurricular</th><th class="num">Score</th>
          <th>Achieved material</th><th>Description</th></tr></thead><tbody>
        ${baris.map(b => b.isi.length
          ? b.isi.map((x, i) => `<tr>
              <td>${i === 0 ? `<span class="nl-n">${esc(b.m.nama)}</span>` : ""}</td>
              <td>${esc(x.ekskul)}</td>
              <td class="num"><b>${esc(x.nilai)}</b></td>
              <td><span class="nl-n">${esc(x.materi)}</span></td>
              <td><span class="nl-d">${esc(x.deskripsi)}</span></td></tr>`).join("")
          : `<tr><td><span class="nl-n">${esc(b.m.nama)}</span></td>
              <td colspan="4" style="color:var(--fg-muted)">belum ada nilai</td></tr>`).join("")}
      </tbody></table></div>
      <div class="nl-salin">
        <button class="btn" id="nl-salin-kelas">Salin untuk Homeroom Report</button>
        <button class="btn ghost" id="nl-csv-kelas">Unduh CSV kelas</button>
        <span class="note">Periksa urutan nama sebelum menempel</span>
      </div>`
      : api.emptyBox("Belum ada nilai di kelas ini",
          "Isi dulu lewat tampilan ‘Isi per ekskul’, nilainya akan terkumpul di sini.")}
    </section>`;
  }

  /* ------------------------------------------------------------- penyalinan */
  function salinTeks(teks, pesan) {
    const api = A();
    navigator.clipboard.writeText(teks)
      .then(() => api.toast(pesan))
      .catch(() => {
        const ta = document.createElement("textarea");
        ta.value = teks;
        ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); api.toast(pesan); }
        catch (e) { api.toast("Penyalinan tidak didukung di peramban ini"); }
        ta.remove();
      });
  }

  function unduh(nama, teks) {
    const blob = new Blob(["﻿" + teks], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = nama;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  const csvSel = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';

  function salinGrup() {
    const api = A();
    const g = api.kel.get(nState.groupId);
    const sem = nState.semester;
    const gid = idSimpan(g), keg = namaKegiatan(g);
    const baris = api.anggotaOf(g.id).map(m => {
      const v = nilaiOf(gid, m.id, sem);
      return [v.nilai || "", v.materi || "",
              v.nilai ? buatDeskripsi(v.nilai, v.materi, keg, m.id) : ""].join("\t");
    });
    salinTeks(baris.join("\n"), "3 kolom disalin — tempel di Score, Achieved material, Notes");
  }

  function salinKelas() {
    const api = A();
    const sem = nState.semester;
    const murid = api.data.murid.filter(m => m.kelas === nState.kelas)
      .sort((a, b) => a.nama.localeCompare(b.nama));
    const baris = murid.map(m => {
      const sel = [];
      api.data.kelompok.filter(g => (g.anggota || []).indexOf(m.id) >= 0).forEach(g => {
        (g.program === "sabtu" ? daftarSabtu() : [g.ekskul]).forEach(keg => {
          const v = nilaiOf(idSimpan(g, keg), m.id, sem);
          if (!v.nilai) return;
          sel.push(ekskulEN(keg), v.nilai, v.materi || "",
                   buatDeskripsi(v.nilai, v.materi, keg, m.id));
        });
      });
      return sel.join("\t");
    });
    salinTeks(baris.join("\n"),
      "Disalin — tempel mulai kolom Activity pada baris murid pertama");
  }

  function csvGrup() {
    const api = A();
    const g = api.kel.get(nState.groupId);
    const sem = nState.semester;
    const head = ["Student", "Class", "Extracurricular", "Semester", "Score", "Achieved material", "Description"];
    const gid = idSimpan(g), keg = namaKegiatan(g);
    const baris = api.anggotaOf(g.id).map(m => {
      const v = nilaiOf(gid, m.id, sem);
      return [m.nama, m.kelas, ekskulEN(keg), sem, v.nilai || "", v.materi || "",
              v.nilai ? buatDeskripsi(v.nilai, v.materi, keg, m.id) : ""].map(csvSel).join(",");
    });
    unduh("nilai-" + gid.replace("::", "-") + "-sem" + sem + ".csv", [head.map(csvSel).join(",")].concat(baris).join("\r\n"));
  }

  function csvKelas() {
    const api = A();
    const sem = nState.semester;
    const head = ["Student", "Class", "Extracurricular", "Semester", "Score", "Achieved material", "Description"];
    const out = [head.map(csvSel).join(",")];
    api.data.murid.filter(m => m.kelas === nState.kelas)
      .sort((a, b) => a.nama.localeCompare(b.nama))
      .forEach(m => {
        api.data.kelompok.filter(g => (g.anggota || []).indexOf(m.id) >= 0).forEach(g => {
          (g.program === "sabtu" ? daftarSabtu() : [g.ekskul]).forEach(keg => {
            const v = nilaiOf(idSimpan(g, keg), m.id, sem);
            if (!v.nilai) return;
            out.push([m.nama, m.kelas, ekskulEN(keg), sem, v.nilai, v.materi || "",
                      buatDeskripsi(v.nilai, v.materi, keg, m.id)].map(csvSel).join(","));
          });
        });
      });
    unduh("nilai-kelas-" + nState.kelas + "-sem" + sem + ".csv", out.join("\r\n"));
  }

  /* --------------------------------------------------------------- simpan */
  function catat(mid, patch) {
    const g = A().kel.get(nState.groupId);
    const sem = nState.semester;
    const gid = idSimpan(g);
    const k = kunci(gid, mid, sem);
    const lama = nilaiOf(gid, mid, sem);
    const baru = Object.assign({}, lama, patch);
    baru.deskripsi = baru.nilai ? buatDeskripsi(baru.nilai, baru.materi, namaKegiatan(g), mid) : "";
    ubah.set(k, { groupId: gid, muridId: mid, semester: sem,
                  nilai: baru.nilai, materi: baru.materi, deskripsi: baru.deskripsi });
  }

  /** Materi berlaku satu kelompok: diterapkan ke setiap murid yang sudah punya nilai,
      dan deskripsinya dirangkai ulang. Murid yang belum dinilai ikut saat nilainya diketuk. */
  function terapkanMateri() {
    const api = A();
    const teks = ((nState.materiKetik === null ? "" : nState.materiKetik) || "").trim();
    const g = api.kel.get(nState.groupId);
    const gid = idSimpan(g), sem = nState.semester;
    const ang = api.anggotaOf(g.id);
    var kena = 0;
    ang.forEach(m => {
      if (!nilaiOf(gid, m.id, sem).nilai) return;   // yang belum dinilai dilewati
      catat(m.id, { materi: teks });
      kena++;
    });
    nState.materiKetik = teks;
    api.toast(kena ? "Materi diterapkan ke " + kena + " murid yang sudah dinilai"
                   : "Materi disimpan — akan dipakai begitu nilai diisi");
    api.render();
  }

  async function simpan() {
    const api = A();
    if (!ubah.size) { api.toast("Tidak ada perubahan"); return; }
    const entri = [...ubah.values()];
    const tombol = $("#nl-simpan");
    if (tombol) { tombol.disabled = true; tombol.textContent = "Menyimpan…"; }
    try {
      await api.api("POST", "simpanNilai", { oleh: api.pencatat || "", entri: entri });
      ubah.clear();
      nState.materiKetik = null;
      api.toast(entri.length + " nilai tersimpan");
      api.jadwalSegar(1500);
      api.render();
    } catch (err) {
      api.toast("Gagal menyimpan: " + err.message);
      if (tombol) { tombol.disabled = false; tombol.textContent = "Simpan nilai"; }
    }
  }

  /* ---------------------------------------------------------------- ikatan */
  function bind() {
    const api = A();
    const on = api.on;

    document.querySelectorAll("[data-nl-tampil]").forEach(b => b.onclick = () => {
      nState.tampilan = b.dataset.nlTampil; api.render();
    });
    on("#nl-prog", "change", e => { nState.program = e.target.value; nState.groupId = null; nState.materiKetik = null; api.render(); });
    on("#nl-grp", "change", e => { nState.groupId = e.target.value; nState.materiKetik = null; api.render(); });
    on("#nl-keg", "change", e => { nState.sabtuEkskul = e.target.value; nState.materiKetik = null; api.render(); });
    on("#nl-sem", "change", e => { nState.semester = e.target.value; nState.materiKetik = null; api.render(); });
    on("#nl-sem2", "change", e => { nState.semester = e.target.value; api.render(); });
    on("#nl-kls", "change", e => { nState.kelas = e.target.value; api.render(); });

    document.querySelectorAll("[data-nl-nilai]").forEach(b => b.onclick = () => {
      const mid = b.closest("[data-nl-m]").dataset.nlM;
      const g = api.kel.get(nState.groupId);
      const gid = idSimpan(g), sem = nState.semester;
      const skr = nilaiOf(gid, mid, sem).nilai;
      const pilih = skr === b.dataset.nlNilai ? "" : b.dataset.nlNilai;
      const materi = materiKelompok(gid, api.anggotaOf(g.id), sem);
      catat(mid, pilih ? { nilai: pilih, materi: materi } : { nilai: "", materi: "" });
      api.render();
    });

    on("#nl-mm", "input", e => { nState.materiKetik = e.target.value; });
    on("#nl-mm-ok", "click", terapkanMateri);
    on("#nl-mm", "keydown", e => { if (e.key === "Enter") { e.preventDefault(); terapkanMateri(); } });

    on("#nl-simpan", "click", simpan);
    on("#nl-salin-grup", "click", salinGrup);
    on("#nl-salin-kelas", "click", salinKelas);
    on("#nl-csv", "click", csvGrup);
    on("#nl-csv-kelas", "click", csvKelas);
  }

  window.EKSKUL_NILAI = { view: view, bind: bind, buatDeskripsi: buatDeskripsi, ekskulEN: ekskulEN };
})();
