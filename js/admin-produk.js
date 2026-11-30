let dataPrd = [
  { id: 1, nama: "Cookies Cokelat", varian: "500gr", harga: 125000, status: "Ready Stock", foto: "images/cookies-cokelat.jpg", deskripsi: "Cookies renyah di luar dan lembut di dalam dengan chocolate chips." },
  { id: 2, nama: "Kue Kacang Coklat", varian: "500gr", harga: 125000, status: "Ready Stock", foto: "images/kue-kacang-cokelat.jpg", deskripsi: "Kue kacang berpadu cokelat pekat dengan kacang mede utuh." },
  { id: 3, nama: "Kastangel Keju", varian: "500gr", harga: 125000, status: "Ready Stock", foto: "images/kastangel-keju.jpg", deskripsi: "Kastangel keju edam panggang renyah dan gurih." },
  { id: 4, nama: "Kue Kacang", varian: "500gr", harga: 125000, status: "Ready Stock", foto: "images/kue-kacang-love.jpg", deskripsi: "Kue kacang berbentuk hati dengan taburan wijen." },
  { id: 5, nama: "Nastar Keju", varian: "500gr", harga: 125000, status: "Ready Stock", foto: "images/nastar-keju.jpg", deskripsi: "Nastar lembut selai nanas homemade dengan taburan keju parut." },
  { id: 6, nama: "Kurma Kacang", varian: "500gr", harga: 125000, status: "Ready Stock", foto: "images/kurma-kacang.jpg", deskripsi: "Kurma pilihan berbalut cokelat dan kacang cincang." },
  { id: 7, nama: "Kue Yaya", varian: "500gr", harga: 125000, status: "Ready Stock", foto: "images/kue-yaya.jpg", deskripsi: "Kue renyah bertabur parutan keju dengan selai stroberi." },
  { id: 8, nama: "Lidah Kucing Keju", varian: "500gr", harga: 125000, status: "Ready Stock", foto: "images/lidah-kucing-keju.jpg", deskripsi: "Lidah kucing tipis renyah dengan keju cheddar." },
  { id: 9, nama: "Pia Bulan", varian: "500gr", harga: 125000, status: "Pre Order", foto: "images/pia-bulan.jpg", deskripsi: "Kue pia keemasan bertekstur lembut dengan isian manis." },
  { id: 10, nama: "Kue Fifty Fifty", varian: "500gr", harga: 125000, status: "Ready Stock", foto: "images/kue-fifty-fifty.jpg", deskripsi: "Kue kering mentega balutan cokelat hitam dan putih." }
];

let statusFilterPrd = "Semua";
let halPrd = 1;
let dataUrlFotoSementara = "";

function putarFilterPrd() {
  let dftFilter = ["Semua", "Ready Stock", "Pre Order"];
  let posisi = 0;

  for (let i = 0; i < dftFilter.length; i++) {
    if (dftFilter[i] === statusFilterPrd) {
      posisi = i;
    }
  }

  posisi = posisi + 1;
  if (posisi >= dftFilter.length) {
    posisi = 0;
  }

  statusFilterPrd = dftFilter[posisi];

  let tmbl = document.getElementById("btnFilterProduk");
  if (tmbl !== null) {
    if (statusFilterPrd === "Semua") {
      tmbl.textContent = "Filter";
    } else {
      tmbl.textContent = "Filter: " + statusFilterPrd;
    }
  }

  tampilPrd();
}

function tampilPrd() {
  let inputCari = document.getElementById("searchProduk");
  let q = "";

  if (inputCari !== null) {
    q = inputCari.value.toLowerCase();
  }

  let hasil = [];

  for (let i = 0; i < dataPrd.length; i++) {
    const prd = dataPrd[i];
    let cocokCari = prd.nama.toLowerCase().indexOf(q) !== -1;
    let cocokFilter = statusFilterPrd === "Semua" || prd.status === statusFilterPrd;

    if (cocokCari && cocokFilter) {
      hasil.push(prd);
    }
  }

  let tbody = document.getElementById("tbodyProduk");

  if (tbody !== null) {
    let html = "";

    for (let j = 0; j < hasil.length; j++) {
      const p = hasil[j];

      html += "<tr>";
      html += '<td><img src="' + p.foto + '" alt="' + p.nama + '" class="product-thumb" /></td>';
      html += "<td>" + p.nama + "</td>";
      html += "<td>" + formatRupiah(p.harga) + "</td>";
      html += "<td>" + p.status + "</td>";
      html += "<td>";
      html += '<button class="action-link" onclick="editPrd(' + p.id + ')">Edit</button>';
      html += '<button class="action-link" onclick="hapusPrd(' + p.id + ')">Hapus</button>';
      html += "</td>";
      html += "</tr>";
    }

    tbody.innerHTML = html;
  }

  tampilPaginasi("pagProduk", halPrd, "produk");
}

function bukaModalPrd(item) {
  if (typeof item === "undefined") {
    item = null;
  }

  dataUrlFotoSementara = "";

  const nmBerkas = document.getElementById("fotoFileName");
  const inputFoto = document.getElementById("inputFotoProduk");

  if (nmBerkas !== null) {
    nmBerkas.textContent = "";
  }
  if (inputFoto !== null) {
    inputFoto.value = "";
  }

  if (item !== null) {
    document.getElementById("modalProdukTitle").textContent = "EDIT PRODUK";
    document.getElementById("editProdukId").value = item.id;
    document.getElementById("inputNamaProduk").value = item.nama;
    document.getElementById("inputVarianProduk").value = item.varian || "";
    document.getElementById("inputHargaProduk").value = item.harga;
    document.getElementById("inputDeskripsiProduk").value = item.deskripsi || "";

    const semuaStatus = document.querySelectorAll('input[name="statusProduk"]');
    for (let i = 0; i < semuaStatus.length; i++) {
      if (semuaStatus[i].value === item.status) {
        semuaStatus[i].checked = true;
      } else {
        semuaStatus[i].checked = false;
      }
    }

    document.getElementById("btnSubmitProduk").textContent = "Simpan";
  } else {
    document.getElementById("modalProdukTitle").textContent = "TAMBAH PRODUK";
    document.getElementById("editProdukId").value = "";
    document.getElementById("inputNamaProduk").value = "";
    document.getElementById("inputVarianProduk").value = "";
    document.getElementById("inputHargaProduk").value = "";
    document.getElementById("inputDeskripsiProduk").value = "";

    const statusAwal = document.querySelector('input[name="statusProduk"][value="Ready Stock"]');
    if (statusAwal !== null) {
      statusAwal.checked = true;
    }

    document.getElementById("btnSubmitProduk").textContent = "Tambahkan";
  }

  document.getElementById("modalProduk").classList.add("show");
}

function pratinjauFoto(e) {
  const berkas = e.target.files[0];
  if (!berkas) {
    return;
  }

  document.getElementById("fotoFileName").textContent = berkas.name;

  const pembaca = new FileReader();
  pembaca.onload = function (hasil) {
    dataUrlFotoSementara = hasil.target.result;
  };
  pembaca.readAsDataURL(berkas);
}

function simpanPrd() {
  const idVal = document.getElementById("editProdukId").value;
  const nm = document.getElementById("inputNamaProduk").value.trim();
  const varian = document.getElementById("inputVarianProduk").value.trim();
  const hrg = Number(document.getElementById("inputHargaProduk").value) || 125000;
  const statusInput = document.querySelector('input[name="statusProduk"]:checked');
  let status = "Ready Stock";
  const desk = document.getElementById("inputDeskripsiProduk").value.trim();

  if (statusInput !== null) {
    status = statusInput.value;
  }

  if (nm === "") {
    alert("Harap isi Nama Produk terlebih dahulu.");
    return;
  }

  if (idVal !== "") {
    const idAngka = parseInt(idVal, 10);
    let indeks = -1;

    for (let i = 0; i < dataPrd.length; i++) {
      if (dataPrd[i].id === idAngka) {
        indeks = i;
      }
    }

    if (indeks > -1) {
      dataPrd[indeks].nama = nm;
      dataPrd[indeks].varian = varian;
      dataPrd[indeks].harga = hrg;
      dataPrd[indeks].status = status;
      dataPrd[indeks].deskripsi = desk;

      if (dataUrlFotoSementara !== "") {
        dataPrd[indeks].foto = dataUrlFotoSementara;
      }
    }
  } else {
    let fotoBaru = "images/kastangel-keju.jpg";
    if (dataUrlFotoSementara !== "") {
      fotoBaru = dataUrlFotoSementara;
    }

    const prdBaru = {
      id: Date.now(),
      nama: nm,
      varian: varian,
      harga: hrg,
      status: status,
      deskripsi: desk,
      foto: fotoBaru
    };

    let dftBaru = [prdBaru];
    for (let j = 0; j < dataPrd.length; j++) {
      dftBaru.push(dataPrd[j]);
    }
    dataPrd = dftBaru;
  }

  tutupModal("modalProduk");
  tampilPrd();
}

function editPrd(id) {
  for (let i = 0; i < dataPrd.length; i++) {
    if (dataPrd[i].id === id) {
      bukaModalPrd(dataPrd[i]);
    }
  }
}

function hapusPrd(id) {
  if (confirm("Hapus produk ini dari daftar?")) {
    let dftBaru = [];

    for (let i = 0; i < dataPrd.length; i++) {
      if (dataPrd[i].id !== id) {
        dftBaru.push(dataPrd[i]);
      }
    }

    dataPrd = dftBaru;
    tampilPrd();
  }
}

function gantiHal(jenis, hal) {
  halPrd = hal;
  tampilPrd();
}

tampilPrd();
