const halCheckout = ambilElm("[data-checkout-page]");

let itemCheckout = [
  { slug: "kue-mpit", name: "Kue Mpit", size: "350 Gram", qty: 1, price: 125000 },
  { slug: "kue-kacang-cokelat", name: "Kue Kacang Cokelat", size: "350 Gram", qty: 1, price: 125000 }
];

let diskCheckout = 0;
let ongkirCheckout = 10000;
let kurirDipilih = "Cash On Delivery";

function tampilCheckout() {
  let jmlItem = 0;

  for (let i = 0; i < itemCheckout.length; i++) {
    let qty = itemCheckout[i].qty;
    if (!qty) {
      qty = 1;
    }
    jmlItem = jmlItem + qty;
  }

  const elmJml = ambilElm("[data-order-count]");
  if (elmJml !== null) {
    elmJml.textContent = "" + jmlItem;
  }

  const wadahItem = ambilElm("[data-order-items]");
  if (wadahItem !== null) {
    let htmlItem = "";

    for (let j = 0; j < itemCheckout.length; j++) {
      const item = itemCheckout[j];
      let q = item.qty;
      if (!q) {
        q = 1;
      }

      const totalBaris = item.price * q;
      let meta = "";

      if (q > 1) {
        meta = '<span class="order-item-meta">' + q + " × " + formatRupiah(item.price);
        if (item.size) {
          meta = meta + " (" + amankanHtml(item.size) + ")";
        }
        meta = meta + "</span>";
      }

      htmlItem += '<div class="order-item">';
      htmlItem += '  <img src="images/' + amankanHtml(item.slug) + '.jpg" alt="' + amankanHtml(item.name) + '">';
      htmlItem += '  <div class="order-item-info">';
      htmlItem += '    <h3>' + amankanHtml(item.name) + '</h3>';
      htmlItem += '    <p>' + formatRupiah(totalBaris) + '</p>';
      htmlItem += '    ' + meta;
      htmlItem += '  </div>';
      htmlItem += '</div>';
    }

    wadahItem.innerHTML = htmlItem;
  }

  let subtotal = 0;
  for (let k = 0; k < itemCheckout.length; k++) {
    let jml = itemCheckout[k].qty;
    if (!jml) {
      jml = 1;
    }
    subtotal = subtotal + (itemCheckout[k].price * jml);
  }

  let disk = diskCheckout;
  if (disk > subtotal) {
    disk = subtotal;
  }

  let total = subtotal - disk + ongkirCheckout;
  if (total < 0) {
    total = 0;
  }

  const elmSubtotal = ambilElm("[data-co-subtotal]");
  const elmOngkir = ambilElm("[data-co-shipping]");
  const barisDisk = ambilElm("[data-co-discount-row]");
  const elmDisk = ambilElm("[data-co-discount]");
  const elmTotal = ambilElm("[data-co-total]");

  if (elmSubtotal !== null) {
    elmSubtotal.textContent = formatRupiah(subtotal);
  }

  if (elmOngkir !== null) {
    if (ongkirCheckout === 0) {
      elmOngkir.textContent = "Gratis";
    } else {
      elmOngkir.textContent = formatRupiah(ongkirCheckout);
    }
  }

  if (barisDisk !== null && elmDisk !== null) {
    if (disk > 0) {
      barisDisk.hidden = false;
      elmDisk.textContent = "Rp -" + disk.toLocaleString("id-ID");
    } else {
      barisDisk.hidden = true;
    }
  }

  if (elmTotal !== null) {
    elmTotal.textContent = formatRupiah(total);
  }
}

function pasangPilihanKurir() {
  const kartuKurir = ambilSemuaElm(".courier-card");

  for (let i = 0; i < kartuKurir.length; i++) {
    kartuKurir[i].addEventListener("click", function () {
      for (let j = 0; j < kartuKurir.length; j++) {
        kartuKurir[j].classList.remove("is-active");
        kartuKurir[j].setAttribute("aria-checked", "false");
      }

      this.classList.add("is-active");
      this.setAttribute("aria-checked", "true");

      let nmKurir = this.getAttribute("data-courier");
      if (nmKurir === null) {
        nmKurir = "Cash On Delivery";
      }
      kurirDipilih = nmKurir;

      let biaya = parseInt(this.getAttribute("data-shipping"), 10);
      if (isNaN(biaya)) {
        biaya = 0;
      }
      ongkirCheckout = biaya;

      tampilCheckout();
    });
  }
}

if (halCheckout !== null) {

  const tmblUbahAlmt = ambilElm("[data-edit-address]");
  const teksAlmt = ambilElm("[data-address-text]");
  const formAlmt = ambilElm("[data-address-form]");
  const inputAlmt = ambilElm("[data-address-input]");

  if (tmblUbahAlmt !== null && formAlmt !== null && teksAlmt !== null && inputAlmt !== null) {
    tmblUbahAlmt.addEventListener("click", function () {
      if (formAlmt.hidden === true) {
        formAlmt.hidden = false;
        teksAlmt.hidden = true;
        tmblUbahAlmt.textContent = "Batal";
        inputAlmt.focus();
      } else {
        formAlmt.hidden = true;
        teksAlmt.hidden = false;
        tmblUbahAlmt.textContent = "Ubah";
      }
    });

    formAlmt.addEventListener("submit", function (e) {
      e.preventDefault();

      const almtBaru = inputAlmt.value.trim();
      if (almtBaru === "") {
        tampilkanNotif("Alamat pengiriman tidak boleh kosong");
        return;
      }

      teksAlmt.textContent = almtBaru;
      formAlmt.hidden = true;
      teksAlmt.hidden = false;
      tmblUbahAlmt.textContent = "Ubah";

      tampilkanNotif("Alamat pengiriman diperbarui");
    });
  }

  pasangPilihanKurir();

  const tmblBayar = ambilElm("[data-pay-btn]");

  if (tmblBayar !== null) {
    tmblBayar.addEventListener("click", function () {
      window.location.href = "pembayaran.html";
    });
  }

  tampilCheckout();
}
