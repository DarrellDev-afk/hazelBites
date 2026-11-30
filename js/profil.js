const halProfil = ambilElm("[data-profile-page]");

if (halProfil !== null) {
  const inputNmProfil = ambilElmId("prof-name");
  const inputEmailProfil = ambilElmId("prof-email");
  const inputTlpProfil = ambilElmId("prof-phone");
  const inputFotoProfil = ambilElm("[data-photo-input]");
  const tmblGantiFoto = ambilElm("[data-change-photo]");
  const gbrProfil = ambilElm("[data-profile-img]");
  const ikonProfilKosong = halProfil.querySelector(".profile-placeholder-icon");

  if (tmblGantiFoto !== null && inputFotoProfil !== null) {
    tmblGantiFoto.addEventListener("click", function () {
      inputFotoProfil.click();
    });

    inputFotoProfil.addEventListener("change", function () {
      let berkas = null;

      if (inputFotoProfil.files && inputFotoProfil.files[0]) {
        berkas = inputFotoProfil.files[0];
      }

      if (berkas === null) {
        return;
      }

      const pembaca = new FileReader();

      pembaca.onload = function (e) {
        if (gbrProfil !== null) {
          gbrProfil.src = e.target.result;
          gbrProfil.hidden = false;
        }

        if (ikonProfilKosong !== null) {
          ikonProfilKosong.style.display = "none";
        }

        tampilkanNotif("Foto profil dipilih");
      };

      pembaca.readAsDataURL(berkas);
    });
  }

  const formProfil = ambilElm("[data-profile-form]");

  if (formProfil !== null) {
    formProfil.addEventListener("submit", function (e) {
      e.preventDefault();
      tampilkanNotif("Profil berhasil disimpan");
    });
  }

  const tmblLogout = ambilElm("[data-logout]");

  if (tmblLogout !== null) {
    tmblLogout.addEventListener("click", function () {
      tampilkanNotif("Berhasil keluar dari akun...");
      setTimeout(function () {
        window.location.href = "index.html";
      }, 800);
    });
  }
}
