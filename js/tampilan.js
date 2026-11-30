const tmblMenu = ambilElm("[data-nav-toggle]");
const menuNav = ambilElm("[data-nav]");

if (tmblMenu !== null && menuNav !== null) {
  tmblMenu.addEventListener("click", function () {
    menuNav.classList.toggle("open");

    if (menuNav.classList.contains("open")) {
      tmblMenu.setAttribute("aria-expanded", "true");
    } else {
      tmblMenu.setAttribute("aria-expanded", "false");
    }
  });

  const tautanMenu = menuNav.getElementsByTagName("a");
  for (let i = 0; i < tautanMenu.length; i++) {
    tautanMenu[i].addEventListener("click", function () {
      menuNav.classList.remove("open");
      tmblMenu.setAttribute("aria-expanded", "false");
    });
  }
}

const avatarNavbar = ambilElm("[data-avatar]");
const menuTurunProfil = ambilElm("[data-dropdown]");

function tutupMenuTurunProfil() {
  if (menuTurunProfil === null) {
    return;
  }
  if (menuTurunProfil.hidden === false) {
    menuTurunProfil.hidden = true;
    if (avatarNavbar !== null) {
      avatarNavbar.setAttribute("aria-expanded", "false");
    }
  }
}

if (avatarNavbar !== null && menuTurunProfil !== null) {
  avatarNavbar.addEventListener("click", function (e) {
    e.stopPropagation();

    if (menuTurunProfil.hidden === true) {
      menuTurunProfil.hidden = false;
      avatarNavbar.setAttribute("aria-expanded", "true");
    } else {
      menuTurunProfil.hidden = true;
      avatarNavbar.setAttribute("aria-expanded", "false");
    }
  });

  const tautanMenuTurun = menuTurunProfil.querySelectorAll("a");
  tautanMenuTurun.forEach(function (tautan) {
    tautan.addEventListener("click", function (e) {
      e.stopPropagation();

      let href = this.getAttribute("href");
      tutupMenuTurunProfil();

      if (href === null || href === "#" || href.charAt(0) === "#") {
        e.preventDefault();
        const label = this.textContent.trim().toLowerCase();

        if (label.indexOf("riwayat") !== -1) {
          window.location.href = "riwayat-pesanan.html";
        } else {
          window.location.href = "edit-profil.html";
        }
      }
    });
  });

  document.addEventListener("click", tutupMenuTurunProfil);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      tutupMenuTurunProfil();
    }
  });
}

const tmblKrj = ambilElm("[data-cart]");

if (tmblKrj !== null && tmblKrj.tagName === "BUTTON") {
  tmblKrj.addEventListener("click", function () {
    window.location.href = "keranjang.html";
  });
}

const tmblKembali = ambilElm("[data-back]");

if (tmblKembali !== null) {
  tmblKembali.addEventListener("click", function (e) {
    const tujuanDefault = tmblKembali.getAttribute("href");
    const halDetail = ambilElm("[data-detail]");

    if (halDetail !== null && document.referrer) {
      if (document.referrer.indexOf("katalog-tamu.html") !== -1) {
        e.preventDefault();
        window.location.href = "katalog-tamu.html";
        return;
      }
      if (document.referrer.indexOf("katalog.html") !== -1) {
        e.preventDefault();
        window.location.href = "katalog.html";
        return;
      }
    }

    if (tujuanDefault !== null && tujuanDefault !== "" && tujuanDefault !== "#") {
      e.preventDefault();
      window.location.href = tujuanDefault;
    }
  });
}

const inputCari = ambilElmId("search");
const formCari = ambilElm("[data-search-form]");
const hasilKosong = ambilElm("[data-no-result]");

if (inputCari !== null && formCari !== null) {
  const kartuPrd = ambilSemuaElm(".product-card");

  function saringPrd() {
    let kataKunci = inputCari.value.trim().toLowerCase();
    let jmlTerlihat = 0;

    kartuPrd.forEach(function (kartu) {
      let nmPrd = kartu.getAttribute("data-name");
      if (nmPrd === null) {
        nmPrd = "";
      }

      if (kataKunci === "" || nmPrd.indexOf(kataKunci) !== -1) {
        kartu.hidden = false;
        jmlTerlihat += 1;
      } else {
        kartu.hidden = true;
      }
    });

    if (hasilKosong !== null) {
      if (kataKunci === "" || jmlTerlihat > 0) {
        hasilKosong.hidden = true;
      } else {
        hasilKosong.hidden = false;
      }
    }
  }

  if (kartuPrd.length > 0) {
    const kataKunciUrl = ambilParameterUrl("q");
    if (kataKunciUrl !== "") {
      inputCari.value = kataKunciUrl;
      saringPrd();
    }
    inputCari.addEventListener("input", saringPrd);
  }

  formCari.addEventListener("submit", function (e) {
    e.preventDefault();
    let kataKunci = inputCari.value.trim();

    if (kartuPrd.length === 0) {
      let halKatalog = "katalog.html";
      if (document.body.classList.contains("is-guest")) {
        halKatalog = "katalog-tamu.html";
      }

      if (kataKunci !== "") {
        window.location.href = halKatalog + "?q=" + encodeURIComponent(kataKunci);
      } else {
        window.location.href = halKatalog;
      }
      return;
    }

    saringPrd();

    const katalog = ambilElmId("katalog");
    if (katalog !== null && kataKunci !== "") {
      katalog.scrollIntoView({ behavior: "smooth" });
    }
  });
}

const tautanNavigasi = ambilSemuaElm(".nav a[href^='#']");

function sorotMenu() {
  const posisi = window.scrollY + 140;
  let hrefAktif = "";
  let selisihTerbesar = -1;

  for (let tautan of tautanNavigasi) {
    let href = tautan.getAttribute("href");
    const bagian = document.querySelector(href);

    if (bagian !== null && bagian.offsetTop <= posisi && bagian.offsetTop > selisihTerbesar) {
      selisihTerbesar = bagian.offsetTop;
      hrefAktif = href;
    }
  }

  tautanNavigasi.forEach(function (tautan) {
    const hrefMenu = tautan.getAttribute("href");
    if (hrefMenu === hrefAktif) {
      tautan.style.color = "#c95160";
    } else {
      tautan.style.color = "";
    }
  });
}

if (tautanNavigasi.length > 0) {
  window.addEventListener("scroll", sorotMenu);
  sorotMenu();
}

const tautanFooter = ambilSemuaElm('.footer a[href="#"]');

tautanFooter.forEach(function (tautan) {
  tautan.addEventListener("click", function (e) {
    e.preventDefault();

    const adalahTamu = document.body.classList.contains("is-guest");
    const teks = this.textContent.trim().toLowerCase();
    const aria = this.getAttribute("aria-label");

    if (teks === "cara pemesanan") {
      if (adalahTamu) {
        window.location.href = "katalog-tamu.html";
      } else {
        window.location.href = "katalog.html";
      }
    } else if (teks === "konfirmasi pembayaran") {
      if (adalahTamu) {
        tampilkanNotif("Silakan login untuk konfirmasi pembayaran");
        setTimeout(function () {
          window.location.href = "login.html";
        }, 900);
      } else {
        window.location.href = "pembayaran.html";
      }
    } else if (teks === "cek status pesanan") {
      if (adalahTamu) {
        tampilkanNotif("Silakan login untuk cek status pesanan");
        setTimeout(function () {
          window.location.href = "login.html";
        }, 900);
      } else {
        window.location.href = "riwayat-pesanan.html";
      }
    } else if (aria !== null && aria !== "") {
      tampilkanNotif("Membuka " + aria + " resmi Hazel Bites (@hazelbites)");
    } else {
      tampilkanNotif("Halaman " + this.textContent.trim() + " Hazel Bites");
    }
  });
});
