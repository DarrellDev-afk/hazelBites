const halUlasan = ambilElm("[data-review-page]");

function pasangRatingBintang(grup) {
  const semuaBintang = grup.querySelectorAll("[data-star-val]");

  for (let i = 0; i < semuaBintang.length; i++) {
    semuaBintang[i].addEventListener("click", function () {
      let nilai = parseInt(this.getAttribute("data-star-val"), 10);
      if (isNaN(nilai)) {
        nilai = 5;
      }

      const grupIni = this.parentNode;
      grupIni.setAttribute("data-rating-val", "" + nilai);

      const bintangGrup = grupIni.querySelectorAll("[data-star-val]");

      for (let j = 0; j < bintangGrup.length; j++) {
        let nilaiBintang = parseInt(bintangGrup[j].getAttribute("data-star-val"), 10);
        if (isNaN(nilaiBintang)) {
          nilaiBintang = 0;
        }

        if (nilaiBintang <= nilai) {
          bintangGrup[j].classList.add("is-active");
        } else {
          bintangGrup[j].classList.remove("is-active");
        }
      }
    });
  }
}

if (halUlasan !== null) {

  const slugUlasan = ambilParameterUrl("p");
  const qtyUlasan = ambilParameterUrl("qty");
  const ukrUlasan = ambilParameterUrl("size");

  if (slugUlasan !== "" && typeof dftPrd !== "undefined") {
    let prdUlasan = null;

    for (let i = 0; i < dftPrd.length; i++) {
      if (dftPrd[i].slug === slugUlasan) {
        prdUlasan = dftPrd[i];
      }
    }

    if (prdUlasan !== null) {
      const gbrUlasan = ambilElm("[data-rev-img]");
      const nmUlasan = ambilElm("[data-rev-name]");
      const metaUlasan = ambilElm("[data-rev-meta]");

      if (gbrUlasan !== null) {
        gbrUlasan.src = "images/" + prdUlasan.slug + ".jpg";
        gbrUlasan.alt = prdUlasan.name;
      }

      if (nmUlasan !== null) {
        nmUlasan.textContent = prdUlasan.name;
      }

      if (metaUlasan !== null && (ukrUlasan !== "" || qtyUlasan !== "")) {
        let ukrTampil = "300g";
        if (ukrUlasan !== "") {
          ukrTampil = ukrUlasan;
        }

        let qtyTampil = "1";
        if (qtyUlasan !== "") {
          qtyTampil = qtyUlasan;
        }

        metaUlasan.textContent = "Toples " + ukrTampil + " - Dibeli " + qtyTampil + "x";
      }
    }
  }

  const semuaGrupRating = ambilSemuaElm("[data-rating-group]");

  for (let j = 0; j < semuaGrupRating.length; j++) {
    pasangRatingBintang(semuaGrupRating[j]);
  }

  const inputFotoUlasan = ambilSemuaElm("[data-review-photo]");

  for (let k = 0; k < inputFotoUlasan.length; k++) {
    inputFotoUlasan[k].addEventListener("change", function () {
      let berkas = null;

      if (this.files && this.files[0]) {
        berkas = this.files[0];
      }

      if (berkas === null) {
        return;
      }

      const slot = this.parentNode;
      const gbr = slot.querySelector("img");
      const tmblPlus = slot.querySelector(".review-photo-plus");
      const pembaca = new FileReader();

      pembaca.onload = function (e) {
        if (gbr !== null) {
          gbr.src = e.target.result;
          gbr.hidden = false;
        }

        if (tmblPlus !== null) {
          tmblPlus.hidden = true;
        }
      };

      pembaca.readAsDataURL(berkas);
    });
  }

  const formUlasan = ambilElm("[data-review-form]");

  if (formUlasan !== null) {
    formUlasan.addEventListener("submit", function (e) {
      e.preventDefault();

      tampilkanNotif("Terima kasih! Ulasan Anda berhasil dikirim.");

      setTimeout(function () {
        window.location.href = "riwayat-pesanan.html";
      }, 1200);
    });
  }
}
