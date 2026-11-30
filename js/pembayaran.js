const halByr = ambilElm("[data-payment-page]");
let metodeAktif = "va";

function gantiMetodeByr(metode) {
  metodeAktif = metode;

  const tabMetode = ambilSemuaElm("[data-pay-method]");
  for (let i = 0; i < tabMetode.length; i++) {
    if (tabMetode[i].getAttribute("data-pay-method") === metode) {
      tabMetode[i].classList.add("is-active");
      tabMetode[i].setAttribute("aria-selected", "true");
    } else {
      tabMetode[i].classList.remove("is-active");
      tabMetode[i].setAttribute("aria-selected", "false");
    }
  }

  const panelMetode = ambilSemuaElm("[data-pay-panel]");
  for (let j = 0; j < panelMetode.length; j++) {
    if (panelMetode[j].getAttribute("data-pay-panel") === metode) {
      panelMetode[j].hidden = false;
    } else {
      panelMetode[j].hidden = true;
    }
  }
}

function perbaruiPilihanOpsi(nmRadio) {
  const semuaRadio = ambilSemuaElm('input[name="' + nmRadio + '"]');

  for (let i = 0; i < semuaRadio.length; i++) {
    const label = semuaRadio[i].parentNode;

    if (semuaRadio[i].checked) {
      label.classList.add("is-selected");
    } else {
      label.classList.remove("is-selected");
    }
  }
}

function buatQrisSvg() {
  let ukr = 25;
  let kotak = "";
  const posisiPenanda = [
    [1, 1],
    [ukr - 6, 1],
    [1, ukr - 6]
  ];

  for (let r = 0; r < ukr; r++) {
    for (let c = 0; c < ukr; c++) {
      const areaPenanda = (r < 7 && c < 7) || (r < 7 && c >= ukr - 7) || (r >= ukr - 7 && c < 7);

      if (areaPenanda) {
        continue;
      }

      const nilai = (r * 31 + c * 17 + (r ^ c) * 13) % 11;

      if (nilai < 5 || (r === 6 && c % 2 === 0) || (c === 6 && r % 2 === 0)) {
        kotak += '<rect x="' + (c + 1) + '" y="' + (r + 1) + '" width="1" height="1" fill="#1a1410"/>';
      }
    }
  }

  let penanda = "";

  for (let f = 0; f < posisiPenanda.length; f++) {
    let x = posisiPenanda[f][0];
    let y = posisiPenanda[f][1];

    penanda += '<rect x="' + x + '" y="' + y + '" width="7" height="7" fill="none" stroke="#1a1410" stroke-width="1"/>';
    penanda += '<rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3" fill="#1a1410"/>';
  }

  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (ukr + 2) + ' ' + (ukr + 2) + '" shape-rendering="crispEdges">' +
    '<rect width="100%" height="100%" fill="#ffffff"/>' + penanda + kotak + '</svg>';
}

function duaAngka(angka) {
  if (angka < 10) {
    return "0" + angka;
  }
  return "" + angka;
}

if (halByr !== null) {

  const tabByr = ambilSemuaElm("[data-pay-method]");

  for (let i = 0; i < tabByr.length; i++) {
    tabByr[i].addEventListener("click", function () {
      const metode = this.getAttribute("data-pay-method");
      gantiMetodeByr(metode);
    });
  }

  const radioBank = ambilSemuaElm('input[name="va_bank"]');

  for (let j = 0; j < radioBank.length; j++) {
    radioBank[j].addEventListener("change", function () {
      perbaruiPilihanOpsi("va_bank");

      const tampilanVa = ambilElm("[data-va-display]");
      let noVa = this.getAttribute("data-va-number");

      if (tampilanVa !== null && noVa !== null) {
        tampilanVa.textContent = noVa;
      }
    });
  }

  const tmblSalinVa = ambilElm("[data-copy-va]");
  const tampilanVaUtama = ambilElm("[data-va-display]");

  if (tmblSalinVa !== null && tampilanVaUtama !== null) {
    tmblSalinVa.addEventListener("click", function () {
      let noVa = tampilanVaUtama.textContent.trim();

      const inputSementara = document.createElement("textarea");
      inputSementara.value = noVa;
      document.body.appendChild(inputSementara);
      inputSementara.select();
      document.execCommand("copy");
      inputSementara.remove();

      tampilkanNotif("Nomor Virtual Account (" + noVa + ") disalin");
    });
  }

  const radioEwallet = ambilSemuaElm('input[name="ewallet_app"]');

  for (let k = 0; k < radioEwallet.length; k++) {
    radioEwallet[k].addEventListener("change", function () {
      perbaruiPilihanOpsi("ewallet_app");
    });
  }

  const kotakQris = ambilElm("[data-qris-box]");

  if (kotakQris !== null) {
    kotakQris.innerHTML = buatQrisSvg();
  }

  const tmblUnduhQr = ambilElm("[data-download-qr]");

  if (tmblUnduhQr !== null && kotakQris !== null) {
    tmblUnduhQr.addEventListener("click", function () {
      const isiSvg = kotakQris.innerHTML;
      const dataUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(isiSvg);

      const tautan = document.createElement("a");
      tautan.setAttribute("href", dataUrl);
      tautan.setAttribute("download", "QRIS-Hazel-Bites.svg");
      document.body.appendChild(tautan);
      tautan.click();
      tautan.remove();

      tampilkanNotif("Kode QRIS berhasil diunduh");
    });
  }

  const dataByr = {
    orderId: "#ORD-0234",
    items: [
      { slug: "kue-mpit", name: "Kue Mpit", size: "300g", qty: 1, price: 125000 },
      { slug: "kue-kacang-cokelat", name: "Kue Kacang Cokelat", size: "300g", qty: 1, price: 125000 }
    ],
    discount: 0,
    shipping: 10000
  };

  const elmIdPsn = ambilElm("[data-pay-order-id]");
  if (elmIdPsn !== null) {
    elmIdPsn.textContent = dataByr.orderId;
  }

  const wadahItemBayar = ambilElm("[data-pay-items]");
  if (wadahItemBayar !== null) {
    let htmlItemBayar = "";

    for (let m = 0; m < dataByr.items.length; m++) {
      const itemBayar = dataByr.items[m];
      let qtyBayar = itemBayar.qty;
      if (!qtyBayar) {
        qtyBayar = 1;
      }

      let ukr = "300g";
      if (itemBayar.size) {
        ukr = ubahKeGram(itemBayar.size);
      }

      htmlItemBayar += '<div class="pay-order-item">';
      htmlItemBayar += '  <img src="images/' + amankanHtml(itemBayar.slug) + '.jpg" alt="' + amankanHtml(itemBayar.name) + '">';
      htmlItemBayar += '  <div class="pay-order-info">';
      htmlItemBayar += '    <h3>' + amankanHtml(itemBayar.name) + '</h3>';
      htmlItemBayar += '    <p>' + qtyBayar + 'x Toples ' + amankanHtml(ukr) + '</p>';
      htmlItemBayar += '  </div>';
      htmlItemBayar += '  <span class="pay-order-price">' + formatRupiah(itemBayar.price * qtyBayar) + '</span>';
      htmlItemBayar += '</div>';
    }

    wadahItemBayar.innerHTML = htmlItemBayar;
  }

  let subtotalBayar = 0;

  for (let n = 0; n < dataByr.items.length; n++) {
    let jmlBayar = dataByr.items[n].qty;
    if (!jmlBayar) {
      jmlBayar = 1;
    }
    subtotalBayar = subtotalBayar + (dataByr.items[n].price * jmlBayar);
  }

  const biayaAdmin = 1000;
  let diskBayar = dataByr.discount;
  if (diskBayar > subtotalBayar) {
    diskBayar = subtotalBayar;
  }

  let totalBayar = subtotalBayar - diskBayar + biayaAdmin + dataByr.shipping;
  if (totalBayar < 0) {
    totalBayar = 0;
  }

  const elmSubtotalBayar = ambilElm("[data-pay-subtotal]");
  const elmAdmin = ambilElm("[data-pay-admin]");
  const elmOngkirBayar = ambilElm("[data-pay-shipping]");
  const barisDiskBayar = ambilElm("[data-pay-discount-row]");
  const elmDiskBayar = ambilElm("[data-pay-discount]");
  const elmTotalBayar = ambilElm("[data-pay-total]");

  if (elmSubtotalBayar !== null) {
    elmSubtotalBayar.textContent = formatRupiah(subtotalBayar);
  }

  if (elmAdmin !== null) {
    elmAdmin.textContent = formatRupiah(biayaAdmin);
  }

  if (elmOngkirBayar !== null) {
    if (dataByr.shipping === 0) {
      elmOngkirBayar.textContent = "Gratis";
    } else {
      elmOngkirBayar.textContent = formatRupiah(dataByr.shipping);
    }
  }

  if (barisDiskBayar !== null && elmDiskBayar !== null) {
    if (diskBayar > 0) {
      barisDiskBayar.hidden = false;
      elmDiskBayar.textContent = "Rp -" + diskBayar.toLocaleString("id-ID");
    } else {
      barisDiskBayar.hidden = true;
    }
  }

  if (elmTotalBayar !== null) {
    elmTotalBayar.textContent = formatRupiah(totalBayar);
  }

  function ambilLabelMetodeAktif() {
    let labelMetode = "QRIS";

    if (metodeAktif === "va") {
      const bankDipilih = document.querySelector('input[name="va_bank"]:checked');
      if (bankDipilih !== null) {
        labelMetode = "Virtual Account " + bankDipilih.value;
      } else {
        labelMetode = "Virtual Account BCA";
      }
    } else if (metodeAktif === "ewallet") {
      const walletDipilih = document.querySelector('input[name="ewallet_app"]:checked');
      if (walletDipilih !== null) {
        labelMetode = "E-Wallet " + walletDipilih.value;
      } else {
        labelMetode = "E-Wallet DANA";
      }
    }

    return labelMetode;
  }

  function buatWaktuSekarang() {
    const dftBulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    const sekarang = new Date();
    let tglLengkap = sekarang.getDate() + " " + dftBulan[sekarang.getMonth()] + " " + sekarang.getFullYear() + ", " +
      duaAngka(sekarang.getHours()) + ":" + duaAngka(sekarang.getMinutes()) + " WIB";
    let tglSaja = sekarang.getDate() + " " + dftBulan[sekarang.getMonth()] + " " + sekarang.getFullYear();

    return {
      lengkap: tglLengkap,
      saja: tglSaja
    };
  }

  function arahkanKeGagal() {
    const waktuGagal = buatWaktuSekarang();
    const strukGagal = {
      orderId: dataByr.orderId,
      method: ambilLabelMetodeAktif(),
      date: waktuGagal.lengkap,
      total: formatRupiah(totalBayar)
    };
    window.location.href = "pembayaran-gagal.html";
  }

  const elmPewaktu = ambilElm("[data-pay-timer]");

  if (elmPewaktu !== null) {
    let sisaDetik = 23 * 3600 + 59 * 60 + 12;

    setInterval(function () {
      if (sisaDetik > 0) {
        sisaDetik = sisaDetik - 1;
      }

      const jam = Math.floor(sisaDetik / 3600);
      const menit = Math.floor((sisaDetik % 3600) / 60);
      const detik = sisaDetik % 60;

      elmPewaktu.textContent = duaAngka(jam) + ":" + duaAngka(menit) + ":" + duaAngka(detik);

      if (sisaDetik === 0) {
        arahkanKeGagal();
      }
    }, 1000);
  }

  const tmblGagal = ambilElm("[data-fail-pay]");

  if (tmblGagal !== null) {
    tmblGagal.addEventListener("click", function () {
      arahkanKeGagal();
    });
  }

  const tmblKonfirmasi = ambilElm("[data-confirm-pay]");

  if (tmblKonfirmasi !== null) {
    tmblKonfirmasi.addEventListener("click", function () {
      if (metodeAktif === "ewallet") {
        const inputTlp = ambilElm("[data-ewallet-phone]");
        let noTlp = "";

        if (inputTlp !== null) {
          noTlp = inputTlp.value.trim();
        }

        if (noTlp === "" || noTlp.length < 9) {
          tampilkanNotif("Masukkan nomor telepon e-wallet yang valid");
          if (inputTlp !== null) {
            inputTlp.focus();
          }
          return;
        }
      }

      let labelMetode = ambilLabelMetodeAktif();
      const waktuSekarang = buatWaktuSekarang();
      let tglLengkap = waktuSekarang.lengkap;
      let tglSaja = waktuSekarang.saja;

      window.location.href = "pembayaran-berhasil.html";
    });
  }
}
