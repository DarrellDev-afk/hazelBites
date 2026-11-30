const halRiwayat = ambilElm("[data-history-page]");
let dftPsn = [];
let statusRiwayatAktif = "semua";
let kataCariRiwayat = "";

const PSN_AWAL = [
  {
    id: "ord-p1",
    orderNo: "#ORD-12345",
    date: "11 September 2026",
    status: "diproses",
    total: 225000,
    items: [{ slug: "kue-mpit", name: "Kue Mpit", qty: 1, size: "750g", price: 225000 }]
  },
  {
    id: "ord-p2",
    orderNo: "#ORD-12345",
    date: "11 September 2026",
    status: "diproses",
    total: 125000,
    items: [{ slug: "kue-yaya", name: "Kue Yaya", qty: 1, size: "300g", price: 125000 }]
  },
  {
    id: "ord-p3",
    orderNo: "#ORD-12345",
    date: "11 September 2026",
    status: "diproses",
    total: 175000,
    items: [{ slug: "cookies-cokelat", name: "Cookies Cokelat", qty: 1, size: "500g", price: 175000 }]
  },
  {
    id: "ord-k1",
    orderNo: "#ORD-12345",
    date: "11 September 2026",
    status: "dikirim",
    total: 126000,
    items: [{ slug: "lidah-kucing-keju", name: "Lidah Kucing Keju", qty: 1, size: "750g", price: 126000 }]
  },
  {
    id: "ord-k2",
    orderNo: "#ORD-12345",
    date: "11 September 2026",
    status: "dikirim",
    total: 131000,
    items: [{ slug: "kastangel-keju", name: "Kastangel Keju", qty: 1, size: "300g", price: 131000 }]
  },
  {
    id: "ord-k3",
    orderNo: "#ORD-12345",
    date: "11 September 2026",
    status: "dikirim",
    total: 126000,
    items: [{ slug: "nastar-keju", name: "Nastar Keju", qty: 1, size: "300g", price: 126000 }]
  },
  {
    id: "ord-s1",
    orderNo: "#ORD-12345",
    date: "11 September 2026",
    status: "selesai",
    total: 911000,
    items: [
      { slug: "kue-yaya", name: "Kue Yaya Cokelat Kacang", qty: 1, size: "750g", price: 225000 },
      { slug: "pia-bulan", name: "Kue Sus Cokelat", qty: 3, size: "750g", price: 225000 }
    ]
  },
  {
    id: "ord-s2",
    orderNo: "#ORD-12345",
    date: "11 September 2026",
    status: "selesai",
    total: 451000,
    items: [
      { slug: "kurma-kacang", name: "Kue Kacang", qty: 1, size: "750g", price: 225000 },
      { slug: "kue-fifty-fifty", name: "Kue Yaya Cokelat", qty: 1, size: "750g", price: 225000 }
    ]
  },
  {
    id: "ord-s3",
    orderNo: "#ORD-12345",
    date: "11 September 2026",
    status: "selesai",
    total: 261000,
    items: [
      { slug: "kue-kacang-cokelat", name: "Kue Kacang Cokelat", qty: 1, size: "300g", price: 125000 },
      { slug: "kue-mpit", name: "Kue Mpit", qty: 1, size: "300g", price: 125000 }
    ]
  },
  {
    id: "ord-b1",
    orderNo: "#ORD-12345",
    date: "11 September 2026",
    status: "dibatalkan",
    total: 226000,
    items: [{ slug: "cookies-cokelat", name: "Brownies Cokelat", qty: 1, size: "750g", price: 225000 }]
  },
  {
    id: "ord-b2",
    orderNo: "#ORD-12345",
    date: "11 September 2026",
    status: "dibatalkan",
    total: 226000,
    items: [{ slug: "kurma-kacang", name: "Kurma Cokelat", qty: 1, size: "750g", price: 225000 }]
  },
  {
    id: "ord-b3",
    orderNo: "#ORD-12345",
    date: "11 September 2026",
    status: "dibatalkan",
    total: 126000,
    items: [{ slug: "kue-yaya", name: "Kue Yaya Nanas", qty: 1, size: "300g", price: 125000 }]
  }
];

function labelStatusPsn(status) {
  if (status === "diproses") {
    return "Diproses";
  }
  if (status === "dikirim") {
    return "Dikirim";
  }
  if (status === "selesai") {
    return "Selesai";
  }
  if (status === "dibatalkan") {
    return "Dibatalkan";
  }
  return "Diproses";
}

function cariPsn(id) {
  for (let i = 0; i < dftPsn.length; i++) {
    if (dftPsn[i].id === id) {
      return dftPsn[i];
    }
  }
  return null;
}

function pasangAksiRiwayat() {
  let wadah = ambilElm("[data-history-list]");
  if (wadah === null) {
    return;
  }

  const tmblBatal = wadah.querySelectorAll("[data-order-cancel]");
  for (let i = 0; i < tmblBatal.length; i++) {
    tmblBatal[i].addEventListener("click", function () {
      let id = this.getAttribute("data-order-cancel");
      let psn = cariPsn(id);

      if (psn !== null) {
        psn.status = "dibatalkan";
        tampilkanNotif("Pesanan berhasil dibatalkan");
        tampilRiwayat();
      }
    });
  }

  const tmblSelesai = wadah.querySelectorAll("[data-order-finish]");
  for (let j = 0; j < tmblSelesai.length; j++) {
    tmblSelesai[j].addEventListener("click", function () {
      let id = this.getAttribute("data-order-finish");
      let psn = cariPsn(id);

      if (psn !== null) {
        psn.status = "selesai";
        tampilkanNotif("Pesanan ditandai selesai");
        tampilRiwayat();
      }
    });
  }

  const tmblBeliLagi = wadah.querySelectorAll("[data-order-rebuy]");
  for (let k = 0; k < tmblBeliLagi.length; k++) {
    tmblBeliLagi[k].addEventListener("click", function () {
      let id = this.getAttribute("data-order-rebuy");
      let psn = cariPsn(id);

      if (psn === null) {
        return;
      }

      tampilkanNotif("Produk ditambahkan kembali ke keranjang");

      setTimeout(function () {
        window.location.href = "keranjang.html";
      }, 900);
    });
  }
}

function tampilRiwayat() {
  const hasilFilter = [];
  const kunci = kataCariRiwayat.trim().toLowerCase();

  for (let i = 0; i < dftPsn.length; i++) {
    let psn = dftPsn[i];
    const cocokTab = statusRiwayatAktif === "semua" || psn.status === statusRiwayatAktif;

    if (!cocokTab) {
      continue;
    }

    let cocokCari = true;

    if (kunci !== "") {
      cocokCari = psn.orderNo.toLowerCase().indexOf(kunci) !== -1;

      if (!cocokCari) {
        for (let j = 0; j < psn.items.length; j++) {
          if (psn.items[j].name.toLowerCase().indexOf(kunci) !== -1) {
            cocokCari = true;
          }
        }
      }
    }

    if (cocokCari) {
      hasilFilter.push(psn);
    }
  }

  let psnTampil = hasilFilter;

  if (statusRiwayatAktif === "semua" && kunci === "" && hasilFilter.length >= 12) {
    let pertamaDiproses = null;
    let terakhirSelesai = null;

    for (let k = 0; k < hasilFilter.length; k++) {
      if (hasilFilter[k].status === "diproses" && pertamaDiproses === null) {
        pertamaDiproses = hasilFilter[k];
      }
      if (hasilFilter[k].status === "selesai") {
        terakhirSelesai = hasilFilter[k];
      }
    }

    if (pertamaDiproses !== null && terakhirSelesai !== null) {
      psnTampil = [pertamaDiproses, terakhirSelesai];
    }
  }

  const wadahKosong = ambilElm("[data-history-empty]");
  if (wadahKosong !== null) {
    if (psnTampil.length === 0) {
      wadahKosong.hidden = false;
    } else {
      wadahKosong.hidden = true;
    }
  }

  let wadah = ambilElm("[data-history-list]");
  if (wadah === null) {
    return;
  }

  let html = "";

  for (let m = 0; m < psnTampil.length; m++) {
    const data = psnTampil[m];

    let kelasLencana = "history-badge history-badge--dark";
    if (data.status === "dibatalkan") {
      kelasLencana = "history-badge history-badge--cancelled";
    }

    let htmlItem = "";
    for (let n = 0; n < data.items.length; n++) {
      let item = data.items[n];
      let qtyItem = item.qty;
      if (!qtyItem) {
        qtyItem = 1;
      }
      let ukrItem = item.size;
      if (!ukrItem) {
        ukrItem = "300g";
      }

      htmlItem += '<div class="history-item">';
      htmlItem += '  <img src="images/' + amankanHtml(item.slug) + '.jpg" alt="' + amankanHtml(item.name) + '">';
      htmlItem += '  <div class="history-item-info">';
      htmlItem += '    <h2>' + amankanHtml(item.name) + '</h2>';
      htmlItem += '    <p>' + qtyItem + 'x Toples ' + amankanHtml(ukrItem) + '</p>';
      htmlItem += '  </div>';
      htmlItem += '</div>';
    }

    let htmlAksi = "";

    if (data.status === "diproses") {
      htmlAksi = '<button type="button" class="btn-history-action" data-order-cancel="' + amankanHtml(data.id) + '">Batalkan</button>';
    } else if (data.status === "dikirim") {
      htmlAksi = '<button type="button" class="btn-history-action" data-order-finish="' + amankanHtml(data.id) + '">Selesai</button>';
    } else if (data.status === "selesai") {
      htmlAksi = '<button type="button" class="btn-history-action" data-order-rebuy="' + amankanHtml(data.id) + '">Beli Lagi</button>';

      for (let r = 0; r < data.items.length; r++) {
        const itemUlas = data.items[r];
        let slugUlas = "lidah-kucing-keju";
        let qtyUlas = 1;
        let ukrUlas = "300g";

        if (itemUlas) {
          if (itemUlas.slug) {
            slugUlas = itemUlas.slug;
          }
          if (itemUlas.qty) {
            qtyUlas = itemUlas.qty;
          }
          if (itemUlas.size) {
            ukrUlas = itemUlas.size;
          }
        }

        const urlUlasan = "ulasan.html?p=" + encodeURIComponent(slugUlas) +
          "&qty=" + encodeURIComponent(qtyUlas) +
          "&size=" + encodeURIComponent(ukrUlas);

        let labelUlasan = "Beri Ulasan";
        if (data.items.length > 1 && itemUlas && itemUlas.name) {
          labelUlasan = "Ulas " + amankanHtml(itemUlas.name);
        }

        htmlAksi += '<a class="btn-history-action" href="' + urlUlasan + '">' + labelUlasan + '</a>';
      }
    }

    html += '<article class="history-card" data-order-id="' + amankanHtml(data.id) + '">';
    html += '  <div class="history-card-head">';
    html += '    <p class="history-meta">' + amankanHtml(data.orderNo) + ' &bull; ' + amankanHtml(data.date) + '</p>';
    html += '    <span class="' + kelasLencana + '">' + labelStatusPsn(data.status) + '</span>';
    html += '  </div>';
    html += '  <div class="history-items">' + htmlItem + '</div>';
    html += '  <hr class="history-divider">';
    html += '  <div class="history-card-foot">';
    html += '    <p class="history-total">Total Pembayaran : ' + formatRupiah(data.total) + '</p>';

    if (htmlAksi !== "") {
      html += '    <div class="history-actions">' + htmlAksi + '</div>';
    }

    html += '  </div>';
    html += '</article>';
  }

  wadah.innerHTML = html;
  pasangAksiRiwayat();
}

if (halRiwayat !== null) {

  dftPsn = PSN_AWAL;

  const tabRiwayat = ambilSemuaElm("[data-history-tab]");

  for (let j = 0; j < tabRiwayat.length; j++) {
    tabRiwayat[j].addEventListener("click", function () {
      statusRiwayatAktif = this.getAttribute("data-history-tab");
      if (!statusRiwayatAktif) {
        statusRiwayatAktif = "semua";
      }

      for (let k = 0; k < tabRiwayat.length; k++) {
        if (tabRiwayat[k] === this) {
          tabRiwayat[k].classList.add("is-active");
          tabRiwayat[k].setAttribute("aria-selected", "true");
        } else {
          tabRiwayat[k].classList.remove("is-active");
          tabRiwayat[k].setAttribute("aria-selected", "false");
        }
      }

      tampilRiwayat();
    });
  }

  const inputCariRiwayat = ambilElm("[data-history-search]");

  if (inputCariRiwayat !== null) {
    inputCariRiwayat.addEventListener("input", function () {
      kataCariRiwayat = inputCariRiwayat.value;
      tampilRiwayat();
    });
  }

  tampilRiwayat();
}
