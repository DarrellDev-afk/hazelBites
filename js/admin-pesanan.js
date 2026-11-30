let dataPsn = [
  { id: 1, kode: "#KC-88219", nama: "Gustave", wa: "085294589849", tgl: "10 Februari 2026, 15:40 WIB", kurir: "J&T Reguler", alamat: "Jl. Tanimbar No.14 Kel. Kasin Kec. Klojen Kota Malang", barang: "Kastangel", qty: 1, hargaSatuan: 50000, status: "Diproses", resi: "", foto: "images/kastangel-keju.jpg" },
  { id: 2, kode: "#KC-88220", nama: "Yanto", wa: "081234567890", tgl: "10 Februari 2026, 16:10 WIB", kurir: "JNE Reguler", alamat: "Jl. Soekarno Hatta No. 9, Malang", barang: "Kastangel Keju", qty: 2, hargaSatuan: 125000, status: "Diproses", resi: "", foto: "images/kastangel-keju.jpg" },
  { id: 3, kode: "#KC-88221", nama: "Andi", wa: "081333444555", tgl: "11 Februari 2026, 09:15 WIB", kurir: "J&T Express", alamat: "Jl. Ijen No. 22, Klojen, Malang", barang: "Nastar Keju", qty: 1, hargaSatuan: 125000, status: "Diproses", resi: "", foto: "images/nastar-keju.jpg" },
  { id: 4, kode: "#KC-88222", nama: "Yudi", wa: "085788990011", tgl: "11 Februari 2026, 10:05 WIB", kurir: "SiCepat", alamat: "Jl. Sulfat Agung No. 45, Malang", barang: "Kastangel Keju", qty: 2, hargaSatuan: 125000, status: "Diproses", resi: "", foto: "images/kastangel-keju.jpg" },
  { id: 5, kode: "#KC-88223", nama: "Yasir", wa: "082145678912", tgl: "11 Februari 2026, 11:20 WIB", kurir: "J&T Reguler", alamat: "Jl. Dinoyo Permai No. 8, Malang", barang: "Lidah Kucing Keju", qty: 3, hargaSatuan: 125000, status: "Diproses", resi: "", foto: "images/lidah-kucing-keju.jpg" },
  { id: 6, kode: "#KC-88224", nama: "Rudi", wa: "081998877665", tgl: "12 Februari 2026, 13:00 WIB", kurir: "AnterAja", alamat: "Jl. Sawojajar Raya No. 18, Malang", barang: "Cookies Cokelat", qty: 2, hargaSatuan: 125000, status: "Diproses", resi: "", foto: "images/cookies-cokelat.jpg" },
  { id: 7, kode: "#KC-88225", nama: "Elkam", wa: "085611223344", tgl: "12 Februari 2026, 14:30 WIB", kurir: "J&T Reguler", alamat: "Jl. Bandulan No. 31, Malang", barang: "Kurma Cokelat", qty: 1, hargaSatuan: 125000, status: "Diproses", resi: "", foto: "images/kurma-kacang.jpg" },
  { id: 8, kode: "#KC-88226", nama: "Dakir", wa: "081255667788", tgl: "12 Februari 2026, 15:45 WIB", kurir: "JNE Reguler", alamat: "Jl. Galunggung No. 12, Malang", barang: "Kue Kacang", qty: 2, hargaSatuan: 125000, status: "Diproses", resi: "", foto: "images/kue-kacang-love.jpg" },
  { id: 9, kode: "#KC-88227", nama: "Sutris", wa: "085233445566", tgl: "13 Februari 2026, 08:50 WIB", kurir: "J&T Reguler", alamat: "Jl. Kawi Atas No. 7, Malang", barang: "Kastangel Keju", qty: 1, hargaSatuan: 125000, status: "Diproses", resi: "", foto: "images/kastangel-keju.jpg" },
  { id: 10, kode: "#KC-88228", nama: "Alexander", wa: "081776655443", tgl: "13 Februari 2026, 10:15 WIB", kurir: "SiCepat", alamat: "Jl. Dieng No. 50, Malang", barang: "Nastar Keju", qty: 5, hargaSatuan: 125000, status: "Diproses", resi: "", foto: "images/nastar-keju.jpg" },
  { id: 11, kode: "#KC-88229", nama: "Yani", wa: "081344556677", tgl: "13 Februari 2026, 12:40 WIB", kurir: "J&T Reguler", alamat: "Jl. Merjosari No. 19, Malang", barang: "Kastangel Keju", qty: 2, hargaSatuan: 125000, status: "Diproses", resi: "", foto: "images/kastangel-keju.jpg" },
  { id: 12, kode: "#KC-88230", nama: "Yanti", wa: "085899001122", tgl: "14 Februari 2026, 09:05 WIB", kurir: "JNE Reguler", alamat: "Jl. Sigura-gura No. 11, Malang", barang: "Kue Yaya", qty: 2, hargaSatuan: 125000, status: "Diproses", resi: "", foto: "images/kue-yaya.jpg" }
];

let statusFilterPsn = "Semua";
let halPsn = 1;
let idPsnResiTertunda = null;

function putarFilterPsn() {
  let dftFilter = ["Semua", "Diproses", "Dikirim"];
  let posisi = 0;

  for (let i = 0; i < dftFilter.length; i++) {
    if (dftFilter[i] === statusFilterPsn) {
      posisi = i;
    }
  }

  posisi = posisi + 1;
  if (posisi >= dftFilter.length) {
    posisi = 0;
  }

  statusFilterPsn = dftFilter[posisi];

  let tmbl = document.getElementById("btnFilterPesanan");
  if (tmbl !== null) {
    if (statusFilterPsn === "Semua") {
      tmbl.textContent = "Filter";
    } else {
      tmbl.textContent = "Filter: " + statusFilterPsn;
    }
  }

  tampilPsn();
}

function tampilPsn() {
  let inputCari = document.getElementById("searchPesanan");
  let q = "";

  if (inputCari !== null) {
    q = inputCari.value.toLowerCase();
  }

  let hasil = [];

  for (let i = 0; i < dataPsn.length; i++) {
    let psn = dataPsn[i];
    let cocokCari = psn.nama.toLowerCase().indexOf(q) !== -1 || psn.barang.toLowerCase().indexOf(q) !== -1;
    let cocokFilter = statusFilterPsn === "Semua" || psn.status === statusFilterPsn;

    if (cocokCari && cocokFilter) {
      hasil.push(psn);
    }
  }

  let tbody = document.getElementById("tbodyPesanan");

  if (tbody !== null) {
    let html = "";

    for (let j = 0; j < hasil.length; j++) {
      const o = hasil[j];

      let pilihProses = "";
      let pilihDikirim = "";
      if (o.status === "Diproses") {
        pilihProses = " selected";
      }
      if (o.status === "Dikirim") {
        pilihDikirim = " selected";
      }

      html += "<tr>";
      html += "<td>" + o.nama + "</td>";
      html += "<td>" + o.barang + "</td>";
      html += "<td>" + o.qty + "X</td>";
      html += "<td>" + o.status + "</td>";
      html += "<td>";
      html += '<button class="eye-btn" onclick="bukaDetailPsn(' + o.id + ')" title="Lihat Detail Pesanan">';
      html += '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">';
      html += '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>';
      html += '<circle cx="12" cy="12" r="3"></circle>';
      html += "</svg>";
      html += "</button>";
      html += "</td>";
      html += "<td>";
      html += '<select class="status-select" onchange="ubahAksiPsn(' + o.id + ', this.value)">';
      html += '<option value="Diproses"' + pilihProses + ">Proses</option>";
      html += '<option value="Dikirim"' + pilihDikirim + ">Dikirim</option>";
      html += "</select>";
      html += "</td>";
      html += "</tr>";
    }

    tbody.innerHTML = html;
  }

  tampilPaginasi("pagPesanan", halPsn, "pesanan");
}

function bukaDetailPsn(id) {
  let psn = null;

  for (let i = 0; i < dataPsn.length; i++) {
    if (dataPsn[i].id === id) {
      psn = dataPsn[i];
    }
  }

  if (psn === null) {
    return;
  }

  const subtotal = psn.qty * psn.hargaSatuan;
  const ongkir = 10000;
  const total = subtotal + ongkir;

  document.getElementById("detailKode").textContent = psn.kode;
  document.getElementById("detailStatusBadge").textContent = psn.status;
  document.getElementById("detailNama").textContent = psn.nama;
  document.getElementById("detailWa").textContent = psn.wa;
  document.getElementById("detailTgl").textContent = psn.tgl;
  document.getElementById("detailKurir").textContent = psn.kurir;
  document.getElementById("detailAlamat").textContent = psn.alamat;

  const gbrDetail = document.getElementById("detailImg");
  gbrDetail.onerror = function () {
    this.src = "images/kastangel-keju.jpg";
  };
  gbrDetail.src = psn.foto;

  document.getElementById("detailBarang").textContent = psn.barang;
  document.getElementById("detailQty").textContent = psn.qty + "X";
  document.getElementById("detailHargaSatuan").textContent = formatRupiah(psn.hargaSatuan);
  document.getElementById("detailSubtotal").textContent = formatRupiah(subtotal);
  document.getElementById("paySubtotal").textContent = formatRupiah(subtotal);
  document.getElementById("payTotal").textContent = formatRupiah(total);

  const barisResi = document.getElementById("detailResiRow");

  if (psn.resi) {
    barisResi.style.display = "block";
    document.getElementById("detailResiVal").textContent = psn.resi;
  } else {
    barisResi.style.display = "none";
  }

  document.getElementById("modalDetailPesanan").classList.add("show");
}

function ubahAksiPsn(id, newVal) {
  if (newVal === "Dikirim") {
    idPsnResiTertunda = id;
    const inputResi = document.getElementById("inputNomorResi");
    const modalResi = document.getElementById("modalInputResi");
    if (inputResi !== null) {
      inputResi.value = "";
    }
    if (modalResi !== null) {
      modalResi.classList.add("show");
    }
    if (inputResi !== null) {
      inputResi.focus();
    }
  } else {
    for (let i = 0; i < dataPsn.length; i++) {
      if (dataPsn[i].id === id) {
        dataPsn[i].status = "Diproses";
        dataPsn[i].resi = "";
      }
    }
    tampilPsn();
  }
}

function batalModalResi() {
  idPsnResiTertunda = null;
  tutupModal("modalInputResi");
  tampilPsn();
}

function konfirmasiKirimResi() {
  const resi = document.getElementById("inputNomorResi").value.trim();

  if (resi === "") {
    alert("Harap masukkan nomor resi pengiriman terlebih dahulu.");
    return;
  }

  let kdTarget = "";
  for (let i = 0; i < dataPsn.length; i++) {
    if (dataPsn[i].id === idPsnResiTertunda) {
      dataPsn[i].status = "Dikirim";
      dataPsn[i].resi = resi;
      kdTarget = dataPsn[i].kode;
    }
  }

  idPsnResiTertunda = null;
  tutupModal("modalInputResi");
  tampilPsn();
}

function gantiHal(jenis, hal) {
  halPsn = hal;
  tampilPsn();
}

function klikLatarResi(e) {
  if (e.target && e.target.id === "modalInputResi") {
    batalModalResi();
  }
}

const inputResiEl = document.getElementById("inputNomorResi");
if (inputResiEl !== null) {
  inputResiEl.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      konfirmasiKirimResi();
    }
  });
}

tampilPsn();
