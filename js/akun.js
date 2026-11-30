function buatUrlTujuan(nmHal) {
  const lokasi = window.location.href;
  const tanpaHash = lokasi.split("#")[0];
  const tanpaKueri = tanpaHash.split("?")[0];
  const posisiSlash = tanpaKueri.lastIndexOf("/");

  if (posisiSlash !== -1) {
    return tanpaKueri.substring(0, posisiSlash + 1) + nmHal;
  }
  return nmHal;
}

function pindahKeHal(nmHal) {
  const urlLengkap = buatUrlTujuan(nmHal);
  window.location.href = urlLengkap;
}

const formAuth = ambilElm("[data-auth-form]");

if (formAuth !== null) {

  const tmblSandi = ambilElmKelas("auth-toggle-pass");

  for (let i = 0; i < tmblSandi.length; i++) {
    tmblSandi[i].addEventListener("click", function () {
      const input = this.parentElement.querySelector("input");
      if (input === null) {
        return;
      }

      if (input.type === "password") {
        input.type = "text";
        this.textContent = "Sembunyikan";
        this.setAttribute("aria-label", "Sembunyikan password");
      } else {
        input.type = "password";
        this.textContent = "Lihat";
        this.setAttribute("aria-label", "Tampilkan password");
      }
    });
  }

  formAuth.addEventListener("submit", function (e) {
    e.preventDefault();

    const mode = formAuth.getAttribute("data-auth-form");
    let inputEmail = null;
    let inputSandi = null;
    let inputNm = null;

    if (mode === "register") {
      inputNm = ambilElmId("reg-name");
      inputEmail = ambilElmId("reg-email");
      inputSandi = ambilElmId("reg-password");
    } else {
      inputEmail = ambilElmId("login-email");
      inputSandi = ambilElmId("login-password");
    }

    let email = "";
    let sandi = "";
    let nm = "";

    if (inputEmail !== null) {
      email = inputEmail.value.trim();
    }
    if (inputSandi !== null) {
      sandi = inputSandi.value.trim();
    }
    if (inputNm !== null) {
      nm = inputNm.value.trim();
    }

    if (mode === "login" && email.toLowerCase() === "admin@gmail.com" && sandi === "admin") {
      tampilkanNotif("Login berhasil! Mengalihkan...");
      setTimeout(function () {
        pindahKeHal("admin-produk.html");
      }, 500);
      return;
    }

    if (mode === "register" && nm === "") {
      tampilkanNotif("Nama lengkap wajib diisi");
      if (inputNm !== null) {
        inputNm.focus();
      }
      return;
    }

    if (email === "" || email.indexOf("@") === -1) {
      tampilkanNotif("Masukkan alamat email yang valid");
      if (inputEmail !== null) {
        inputEmail.focus();
      }
      return;
    }

    if (sandi === "" || sandi.length < 4) {
      tampilkanNotif("Password minimal 4 karakter");
      if (inputSandi !== null) {
        inputSandi.focus();
      }
      return;
    }

    if (mode === "register") {
      tampilkanNotif("Pendaftaran berhasil! Mengalihkan...");
    } else {
      tampilkanNotif("Login berhasil! Mengalihkan...");
    }

    setTimeout(function () {
      pindahKeHal("beranda.html");
    }, 500);
  });
}

const wadahAuth = ambilElm(".auth-card-img");

if (wadahAuth !== null) {
  const slideAuth = wadahAuth.querySelectorAll(".auth-slide");
  const titikAuth = wadahAuth.querySelectorAll(".dot");

  if (slideAuth.length > 1) {
    let indeksAuth = 0;
    let pewaktuAuth = null;

    function tampilkanSlideAuth(indeks) {

      slideAuth.forEach(function (slide, i) {
        if (i === indeks) {
          slide.classList.add("active");
        } else {
          slide.classList.remove("active");
        }
      });

      titikAuth.forEach(function (titik, j) {
        if (j === indeks) {
          titik.classList.add("active");
        } else {
          titik.classList.remove("active");
        }
      });

      indeksAuth = indeks;
    }

    function slideAuthBerikutnya() {
      let indeksBaru = indeksAuth + 1;
      if (indeksBaru >= slideAuth.length) {
        indeksBaru = 0;
      }
      tampilkanSlideAuth(indeksBaru);
    }

    function mulaiSliderAuth() {
      if (pewaktuAuth !== null) {
        clearInterval(pewaktuAuth);
      }
      pewaktuAuth = setInterval(slideAuthBerikutnya, 4000);
    }

    titikAuth.forEach(function (titik) {
      titik.addEventListener("click", function () {
        const indeksTujuan = parseInt(this.getAttribute("data-index"), 10);
        if (isNaN(indeksTujuan) === false) {
          tampilkanSlideAuth(indeksTujuan);
          mulaiSliderAuth();
        }
      });
    });

    wadahAuth.addEventListener("mouseenter", function () {
      if (pewaktuAuth !== null) {
        clearInterval(pewaktuAuth);
      }
    });

    wadahAuth.addEventListener("mouseleave", mulaiSliderAuth);

    mulaiSliderAuth();
  }
}
