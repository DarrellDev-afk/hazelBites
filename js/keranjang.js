const halKrj = ambilElm("[data-cart-page]");
let dftKrj = null;
let voucherAktif = null;
let diskKrj = 0;

const DFT_VOUCHER = {
  "HAZEL10": { type: "percent", value: 10, label: "Diskon 10%" },
  "HAZEL20": { type: "percent", value: 20, label: "Diskon 20%" },
  "HAZEL50": { type: "fixed", value: 50000, label: "Potongan Rp 50.000" },
  "HEMAT25": { type: "fixed", value: 25000, label: "Potongan Rp 25.000" }
};

function hitungSubtotalKrj() {
  let subtotal = 0;

  for (let i = 0; i < dftKrj.length; i++) {
    if (dftKrj[i].checked !== false) {
      subtotal = subtotal + (dftKrj[i].price * dftKrj[i].qty);
    }
  }

  return subtotal;
}

function perbaruiRingkasanKrj() {
  let subtotal = hitungSubtotalKrj();
  diskKrj = 0;

  if (voucherAktif !== null && subtotal > 0) {
    if (voucherAktif.type === "percent") {
      diskKrj = Math.round(subtotal * (voucherAktif.value / 100));
    } else {
      diskKrj = voucherAktif.value;
      if (diskKrj > subtotal) {
        diskKrj = subtotal;
      }
    }
  }

  let total = subtotal - diskKrj;
  if (total < 0) {
    total = 0;
  }

  const elmSubtotal = ambilElm("[data-subtotal]");
  const elmDisk = ambilElm("[data-discount]");
  const elmTotal = ambilElm("[data-total]");

  if (elmSubtotal !== null) {
    elmSubtotal.textContent = formatRupiah(subtotal);
  }

  if (elmDisk !== null) {
    if (diskKrj > 0) {
      elmDisk.textContent = "Rp -" + diskKrj.toLocaleString("id-ID");
    } else {
      elmDisk.textContent = "Rp -00.000";
    }
  }

  if (elmTotal !== null) {
    elmTotal.textContent = formatRupiah(total);
  }
}

function pasangAksiItemKrj() {
  let wadah = ambilElm("[data-cart-list]");
  if (wadah === null) {
    return;
  }

  const kotakCentang = wadah.querySelectorAll("[data-item-check]");
  for (let i = 0; i < kotakCentang.length; i++) {
    kotakCentang[i].addEventListener("change", function () {
      let indeks = parseInt(this.getAttribute("data-index"), 10);
      if (dftKrj[indeks]) {
        dftKrj[indeks].checked = this.checked;
        perbaruiRingkasanKrj();
      }
    });
  }

  const tmblKurang = wadah.querySelectorAll("[data-item-minus]");
  for (let j = 0; j < tmblKurang.length; j++) {
    tmblKurang[j].addEventListener("click", function () {
      let indeks = parseInt(this.getAttribute("data-index"), 10);
      let item = dftKrj[indeks];

      if (item && item.qty > 1) {
        item.qty = item.qty - 1;
        tampilDftKrj();
      }
    });
  }

  const tmblTambah = wadah.querySelectorAll("[data-item-plus]");
  for (let k = 0; k < tmblTambah.length; k++) {
    tmblTambah[k].addEventListener("click", function () {
      let indeks = parseInt(this.getAttribute("data-index"), 10);
      let item = dftKrj[indeks];

      if (item && item.qty < 99) {
        item.qty = item.qty + 1;
        tampilDftKrj();
      }
    });
  }

  const tmblHapus = wadah.querySelectorAll("[data-item-remove]");
  for (let m = 0; m < tmblHapus.length; m++) {
    tmblHapus[m].addEventListener("click", function () {
      let indeks = parseInt(this.getAttribute("data-index"), 10);
      let item = dftKrj[indeks];

      if (item) {
        const nmDihapus = item.name;
        const krjBaru = [];

        for (let n = 0; n < dftKrj.length; n++) {
          if (n !== indeks) {
            krjBaru.push(dftKrj[n]);
          }
        }

        dftKrj = krjBaru;
        tampilDftKrj();
        tampilkanNotif(nmDihapus + " dihapus dari keranjang");
      }
    });
  }
}

function tampilDftKrj() {
  let wadah = ambilElm("[data-cart-list]");
  const wadahKosong = ambilElm("[data-cart-empty]");

  perbaruiJmlKrj();

  if (wadah === null) {
    return;
  }

  if (dftKrj.length === 0) {
    wadah.innerHTML = "";
    wadah.hidden = true;
    if (wadahKosong !== null) {
      wadahKosong.hidden = false;
    }
    perbaruiRingkasanKrj();
    return;
  }

  wadah.hidden = false;
  if (wadahKosong !== null) {
    wadahKosong.hidden = true;
  }

  let html = "";

  for (let i = 0; i < dftKrj.length; i++) {
    let item = dftKrj[i];
    const dicentang = item.checked !== false;

    let teksUkr = item.size;
    if (item.size.indexOf("Toples") !== 0) {
      teksUkr = "Toples " + item.size;
    }

    html += '<article class="cart-item" data-index="' + i + '">';
    html += '  <div class="cart-item-top">';
    html += '    <label class="cart-check">';
    html += '      <input type="checkbox" data-index="' + i + '" data-item-check';

    if (dicentang) {
      html += ' checked';
    }

    html += ' aria-label="Pilih ' + amankanHtml(item.name) + '">';
    html += '      <span class="cart-checkbox"><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg></span>';
    html += '    </label>';
    html += '    <a class="cart-item-img" href="detail-produk.html?p=' + encodeURIComponent(item.slug) + '">';
    html += '      <img src="images/' + amankanHtml(item.slug) + '.jpg" alt="' + amankanHtml(item.name) + '">';
    html += '    </a>';
    html += '    <div class="cart-item-info">';
    html += '      <h2 class="cart-item-name"><a href="detail-produk.html?p=' + encodeURIComponent(item.slug) + '">' + amankanHtml(item.name) + '</a></h2>';
    html += '      <p class="cart-item-size">' + amankanHtml(teksUkr) + '</p>';
    html += '      <p class="cart-item-price">' + formatRupiah(item.price) + '</p>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="cart-item-bottom">';
    html += '    <div class="cart-qty">';
    html += '      <button type="button" aria-label="Kurangi jumlah" data-index="' + i + '" data-item-minus>&minus;</button>';
    html += '      <span>' + item.qty + '</span>';
    html += '      <button type="button" aria-label="Tambah jumlah" data-index="' + i + '" data-item-plus>+</button>';
    html += '    </div>';
    html += '    <button type="button" class="cart-remove" data-index="' + i + '" data-item-remove>Hapus</button>';
    html += '  </div>';
    html += '</article>';
  }

  wadah.innerHTML = html;
  pasangAksiItemKrj();
  perbaruiRingkasanKrj();
}

if (halKrj !== null) {

  dftKrj = KRJ_AWAL;

  const formVoucher = ambilElm("[data-voucher-form]");
  const inputVoucher = document.getElementById("voucher-input");

  if (formVoucher !== null && inputVoucher !== null) {
    formVoucher.addEventListener("submit", function (e) {
      e.preventDefault();

      const kd = inputVoucher.value.trim().toUpperCase();

      if (kd === "") {
        voucherAktif = null;
        perbaruiRingkasanKrj();
        tampilkanNotif("Masukkan kode voucher terlebih dahulu");
        return;
      }

      if (DFT_VOUCHER[kd]) {
        voucherAktif = DFT_VOUCHER[kd];
        perbaruiRingkasanKrj();
        tampilkanNotif("Voucher " + kd + " berhasil digunakan (" + voucherAktif.label + ")");
      } else {
        voucherAktif = null;
        perbaruiRingkasanKrj();
        tampilkanNotif("Kode voucher tidak valid (coba: HAZEL10)");
      }
    });
  }

  const tmblCheckoutKrj = ambilElm("[data-cart-checkout]");

  if (tmblCheckoutKrj !== null) {
    tmblCheckoutKrj.addEventListener("click", function () {
      const itemDipilih = [];

      for (let j = 0; j < dftKrj.length; j++) {
        if (dftKrj[j].checked !== false) {
          itemDipilih.push(dftKrj[j]);
        }
      }

      if (itemDipilih.length === 0) {
        tampilkanNotif("Pilih minimal 1 produk untuk checkout");
        return;
      }

      window.location.href = "checkout.html";
    });
  }

  tampilDftKrj();
}
