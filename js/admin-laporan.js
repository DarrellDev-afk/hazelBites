const laporanData = [
  { nama: "Yanto", barang: "Kastengel Keju", jumlah: "2X", harga: 225000 },
  { nama: "Yanti", barang: "Kue Yaya", jumlah: "2X", harga: 225000 },
  { nama: "Andik", barang: "Nastar Keju", jumlah: "2X", harga: 225000 },
  { nama: "Mira", barang: "Kue Kacang", jumlah: "2X", harga: 225000 },
  { nama: "Diva", barang: "Lidah Kucing Keju", jumlah: "2X", harga: 225000 },
  { nama: "Zara", barang: "Cookies Cokelat", jumlah: "2X", harga: 225000 },
  { nama: "Chelsea", barang: "Kue Yaya Nanas", jumlah: "2X", harga: 225000 },
  { nama: "Lia", barang: "Pie Bulan", jumlah: "2X", harga: 225000 },
  { nama: "Toha", barang: "Kue Fifty Fifty", jumlah: "2X", harga: 225000 }
];

function tampilLaporan() {
  let inputCari = document.getElementById("cariLaporan");
  let q = "";

  if (inputCari !== null) {
    q = inputCari.value.toLowerCase();
  }

  let hasil = [];

  for (let i = 0; i < laporanData.length; i++) {
    let laporan = laporanData[i];

    if (q === "" || q === "pesanan") {
      hasil.push(laporan);
    } else if (laporan.nama.toLowerCase().indexOf(q) !== -1 || laporan.barang.toLowerCase().indexOf(q) !== -1) {
      hasil.push(laporan);
    }
  }

  let tbody = document.getElementById("tbodyLaporan");

  if (tbody !== null) {
    let html = "";

    for (let j = 0; j < hasil.length; j++) {
      let r = hasil[j];

      html += "<tr>";
      html += "<td>" + r.nama + "</td>";
      html += "<td>" + r.barang + "</td>";
      html += "<td>" + r.jumlah + "</td>";
      html += "<td>Rp " + r.harga.toLocaleString("id-ID") + "</td>";
      html += "</tr>";
    }

    tbody.innerHTML = html;
  }
}

function aturPilPeriode(tombol, label) {
  const semuaPil = document.querySelectorAll(".pill-group:first-child .period-pill");

  for (let i = 0; i < semuaPil.length; i++) {
    semuaPil[i].classList.remove("active");
  }

  tombol.classList.add("active");
}

function perbaruiLabelPeriode() {
  const tglDari = document.getElementById("tglDari").value;
  const tglSampai = document.getElementById("tglSampai").value;

  document.getElementById("periodeHeading").textContent =
    "Ringkasan Periode: " + tglDari + " – " + tglSampai;
}

function eksporLaporanCsv() {
  const baris = [["Nama", "Nama Barang", "Jumlah", "Harga"]];

  for (let i = 0; i < laporanData.length; i++) {
    let laporan = laporanData[i];
    baris.push([laporan.nama, laporan.barang, laporan.jumlah, laporan.harga]);
  }

  baris.push(["TOTAL KESELURUHAN", "", "999+", 12450000]);

  let isiCsv = "";
  for (let j = 0; j < baris.length; j++) {
    isiCsv = isiCsv + baris[j].join(",") + "\n";
  }

  const tautan = document.createElement("a");
  tautan.setAttribute("href", "data:text/csv;charset=utf-8," + encodeURI(isiCsv));
  tautan.setAttribute("download", "laporan-penjualan-hazel-bites.csv");
  document.body.appendChild(tautan);
  tautan.click();
  document.body.removeChild(tautan);
}

tampilLaporan();
