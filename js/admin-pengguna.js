const dataPgn = [
  { id: 1, nama: "Yanto", email: "yanto@gmail.com", status: "Aktif" },
  { id: 2, nama: "Yanti", email: "yanti@gmail.com", status: "Aktif" },
  { id: 3, nama: "Andik", email: "andik@gmail.com", status: "Nonaktif" },
  { id: 4, nama: "Mira", email: "mira@gmail.com", status: "Aktif" },
  { id: 5, nama: "Diva", email: "diva@gmail.com", status: "Aktif" },
  { id: 6, nama: "Zara", email: "zara@gmail.com", status: "Nonaktif" },
  { id: 7, nama: "Chelsea", email: "chellaut@gmail.com", status: "Aktif" },
  { id: 8, nama: "Lia", email: "liadaud@gmail.com", status: "Aktif" },
  { id: 9, nama: "Toha", email: "toha@gmail.com", status: "Aktif" },
  { id: 10, nama: "Floren", email: "floren@gmail.com", status: "Nonaktif" }
];

let statusFilterPgn = "Semua";
let halPgn = 1;

function putarFilterPgn() {
  let dftFilter = ["Semua", "Aktif", "Nonaktif"];
  let posisi = 0;

  for (let i = 0; i < dftFilter.length; i++) {
    if (dftFilter[i] === statusFilterPgn) {
      posisi = i;
    }
  }

  posisi = posisi + 1;
  if (posisi >= dftFilter.length) {
    posisi = 0;
  }

  statusFilterPgn = dftFilter[posisi];

  let tmbl = document.getElementById("btnFilterPengguna");
  if (tmbl !== null) {
    if (statusFilterPgn === "Semua") {
      tmbl.textContent = "Filter";
    } else {
      tmbl.textContent = "Filter: " + statusFilterPgn;
    }
  }

  tampilPgn();
}

function tampilPgn() {
  let inputCari = document.getElementById("searchPengguna");
  let q = "";

  if (inputCari !== null) {
    q = inputCari.value.toLowerCase();
  }

  let hasil = [];

  for (let i = 0; i < dataPgn.length; i++) {
    const pgn = dataPgn[i];
    let cocokCari = pgn.nama.toLowerCase().indexOf(q) !== -1 || pgn.email.toLowerCase().indexOf(q) !== -1;
    let cocokFilter = statusFilterPgn === "Semua" || pgn.status === statusFilterPgn;

    if (cocokCari && cocokFilter) {
      hasil.push(pgn);
    }
  }

  let tbody = document.getElementById("tbodyPengguna");

  if (tbody !== null) {
    let html = "";

    for (let j = 0; j < hasil.length; j++) {
      const u = hasil[j];
      let kelasStatus = "status-nonaktif";
      if (u.status === "Aktif") {
        kelasStatus = "status-aktif";
      }

      html += "<tr>";
      html += "<td>" + u.nama + "</td>";
      html += "<td>" + u.email + "</td>";
      html += '<td class="' + kelasStatus + '">' + u.status + "</td>";
      html += "<td>";
      html += '<button class="dots-btn" onclick="gantiStatusPgn(' + u.id + ')" title="Ubah Status Aktif/Nonaktif">...</button>';
      html += "</td>";
      html += "</tr>";
    }

    tbody.innerHTML = html;
  }

  const ringkasan = document.getElementById("penggunaSummary");
  if (ringkasan !== null) {
    ringkasan.textContent = "Menampilkan 1–" + hasil.length + " dari 25 pengguna";
  }

  tampilPaginasi("pagPengguna", halPgn, "pengguna");
}

function gantiStatusPgn(id) {
  for (let i = 0; i < dataPgn.length; i++) {
    if (dataPgn[i].id === id) {
      if (dataPgn[i].status === "Aktif") {
        dataPgn[i].status = "Nonaktif";
      } else {
        dataPgn[i].status = "Aktif";
      }
    }
  }
  tampilPgn();
}

function gantiHal(jenis, hal) {
  halPgn = hal;
  tampilPgn();
}

tampilPgn();
