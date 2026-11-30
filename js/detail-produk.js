const halDetail = ambilElm("[data-detail]");

if (halDetail !== null && typeof dftPrd !== "undefined") {
  const tamuHal = document.body.classList.contains("is-guest");
  const almtDetail = halDetail.getAttribute("data-detail-page");
  const slugDetail = ambilParameterUrl("p");
  let prdDetail = null;

  for (let i = 0; i < dftPrd.length; i++) {
    if (dftPrd[i].slug === slugDetail) {
      prdDetail = dftPrd[i];
    }
  }

  if (prdDetail === null) {
    prdDetail = dftPrd[0];
  }

  let hrgAktif = prdDetail.price;
  let jmlBeli = 1;

  document.title = prdDetail.name + " - Hazel Bites";

  const elmNm = ambilElm("[data-d-name]");
  const elmHrg = ambilElm("[data-d-price]");
  const elmUlasan = ambilElm("[data-d-reviews]");
  const elmDesk = ambilElm("[data-d-desc]");
  const elmKomposisi = ambilElm("[data-d-comp]");
  const elmAlergen = ambilElm("[data-d-allergen]");
  const elmSimpan = ambilElm("[data-d-storage]");

  if (elmNm !== null) {
    elmNm.textContent = prdDetail.name;
  }
  if (elmHrg !== null) {
    elmHrg.textContent = formatRupiah(hrgAktif);
  }
  if (elmUlasan !== null) {
    elmUlasan.textContent = "(" + prdDetail.reviews + " ulasan)";
  }
  if (elmDesk !== null) {
    elmDesk.textContent = prdDetail.desc;
  }
  if (elmKomposisi !== null) {
    elmKomposisi.textContent = prdDetail.comp;
  }
  if (elmAlergen !== null) {
    elmAlergen.textContent = prdDetail.allergen;
  }
  if (elmSimpan !== null) {
    elmSimpan.textContent = prdDetail.storage;
  }

  const gbrUtama = ambilElm("[data-d-img]");
  if (gbrUtama !== null) {
    gbrUtama.src = "images/" + prdDetail.slug + ".jpg";
    gbrUtama.alt = prdDetail.name;
  }

  const gbrKecil = ambilSemuaElm("[data-d-thumb]");
  for (let j = 0; j < gbrKecil.length; j++) {
    if (gbrUtama !== null) {
      gbrKecil[j].src = gbrUtama.src;
    }
    gbrKecil[j].alt = "";
  }

  const tmblThumb = ambilSemuaElm(".thumb");
  for (let k = 0; k < tmblThumb.length; k++) {
    tmblThumb[k].addEventListener("click", function () {
      for (let t = 0; t < tmblThumb.length; t++) {
        tmblThumb[t].classList.remove("is-active");
      }
      this.classList.add("is-active");

      const gbrDiTmbl = this.querySelector("img");
      if (gbrDiTmbl !== null && gbrUtama !== null) {
        gbrUtama.src = gbrDiTmbl.src;
      }
    });
  }

  const tmblUkr = ambilSemuaElm(".size");

  for (let m = 0; m < tmblUkr.length; m++) {
    tmblUkr[m].addEventListener("click", function () {
      for (let u = 0; u < tmblUkr.length; u++) {
        tmblUkr[u].classList.remove("is-active");
        tmblUkr[u].setAttribute("aria-checked", "false");
      }

      this.classList.add("is-active");
      this.setAttribute("aria-checked", "true");

      const ukrDipilih = this.getAttribute("data-size");
      const hrgUkr = HRG_UKR[ukrDipilih];

      if (hrgUkr) {
        hrgAktif = hrgUkr;
      } else {
        hrgAktif = prdDetail.price;
      }

      const hrgTampil = ambilElm("[data-d-price]");
      if (hrgTampil !== null) {
        hrgTampil.textContent = formatRupiah(hrgAktif);
      }
    });
  }

  const elmQty = ambilElm("[data-qty]");

  function aturJml(nilai) {
    jmlBeli = nilai;

    if (jmlBeli < 1) {
      jmlBeli = 1;
    }
    if (jmlBeli > 99) {
      jmlBeli = 99;
    }

    if (elmQty !== null) {
      elmQty.textContent = "" + jmlBeli;
    }
  }

  const tmblKurangQty = ambilElm("[data-qty-minus]");
  const tmblTambahQty = ambilElm("[data-qty-plus]");

  if (tmblKurangQty !== null) {
    tmblKurangQty.addEventListener("click", function () {
      aturJml(jmlBeli - 1);
    });
  }

  if (tmblTambahQty !== null) {
    tmblTambahQty.addEventListener("click", function () {
      aturJml(jmlBeli + 1);
    });
  }

  function mintaLogin() {
    tampilkanNotif("Silakan login terlebih dahulu");
    setTimeout(function () {
      window.location.href = "login.html";
    }, 1100);
  }

  function tambahKeKrj() {
    const ukrAktif = document.querySelector(".size.is-active");
    let ukr = "350 Gram";

    if (ukrAktif !== null) {
      ukr = ukrAktif.getAttribute("data-size");
    }

    tampilkanNotif(jmlBeli + " × " + prdDetail.name + " (" + ukr + ") masuk keranjang");
  }

  const tmblTambahKrj = ambilElm("[data-add-cart]");

  if (tmblTambahKrj !== null) {
    tmblTambahKrj.addEventListener("click", function () {
      if (tamuHal) {
        mintaLogin();
      } else {
        tambahKeKrj();
      }
    });
  }

  const tmblBeliSekarang = ambilElm("[data-checkout]");

  if (tmblBeliSekarang !== null) {
    tmblBeliSekarang.addEventListener("click", function () {
      if (tamuHal) {
        mintaLogin();
        return;
      }

      const ukrAktif = document.querySelector(".size.is-active");
      let ukr = "350 Gram";

      if (ukrAktif !== null) {
        ukr = ukrAktif.getAttribute("data-size");
      }

      window.location.href = "checkout.html";
    });
  }

  const wadahRekomendasi = ambilElm("[data-reco]");

  if (wadahRekomendasi !== null) {
    let htmlRekomendasi = "";
    let jmlRekomendasi = 0;
    const prdSiap = ["pia-bulan", "nastar-keju", "kue-mpit", "kurma-kacang", "kastangel-keju", "lidah-kucing-keju"];

    for (let n = 0; n < dftPrd.length; n++) {
      if (dftPrd[n].slug === prdDetail.slug) {
        continue;
      }

      if (jmlRekomendasi >= 8) {
        break;
      }

      const prdLain = dftPrd[n];
      let siapStok = false;

      for (let s = 0; s < prdSiap.length; s++) {
        if (prdSiap[s] === prdLain.slug) {
          siapStok = true;
        }
      }

      let lencana = "PRE ORDER";
      if (siapStok) {
        lencana = "READY STOCK";
      }

      let bintang = "";
      for (let b = 0; b < 5; b++) {
        bintang += '<svg class="star" aria-hidden="true"><use href="#i-star"/></svg>';
      }

      htmlRekomendasi += '<a class="product-card" href="' + almtDetail + '?p=' + prdLain.slug + '" data-name="' + prdLain.name.toLowerCase() + '">';
      htmlRekomendasi += '  <img class="product-img" src="images/' + prdLain.slug + '.jpg" alt="' + prdLain.name + '">';
      htmlRekomendasi += '  <h3 class="product-name">' + prdLain.name + '</h3>';
      htmlRekomendasi += '  <p class="product-price">' + formatRupiah(prdLain.price) + '</p>';
      htmlRekomendasi += '  <div class="product-foot"><span class="badge">' + lencana + '</span><div class="stars">' + bintang + '</div></div>';
      htmlRekomendasi += '</a>';

      jmlRekomendasi = jmlRekomendasi + 1;
    }

    wadahRekomendasi.innerHTML = htmlRekomendasi;
  }
}
