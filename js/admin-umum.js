const emailAdmin = document.getElementById("loggedAdminEmail");
if (emailAdmin !== null) {
  emailAdmin.textContent = "admin@gmail.com";
}

function logoutAdmin() {
  window.location.href = "login.html";
}

function gantiBilahSisi() {
  const bilahSisi = document.getElementById("sidebar");
  const latar = document.getElementById("sidebarBackdrop");
  if (bilahSisi === null) {
    return;
  }

  if (window.innerWidth <= 900) {
    bilahSisi.classList.toggle("open");
    if (latar !== null) {
      if (bilahSisi.classList.contains("open")) {
        latar.classList.add("show");
      } else {
        latar.classList.remove("show");
      }
    }
  } else {
    bilahSisi.classList.toggle("collapsed");
  }
}

function tutupBilahSisiHp() {
  const bilahSisi = document.getElementById("sidebar");
  const latar = document.getElementById("sidebarBackdrop");
  if (bilahSisi !== null) {
    bilahSisi.classList.remove("open");
  }
  if (latar !== null) {
    latar.classList.remove("show");
  }
}

window.addEventListener("resize", function () {
  if (window.innerWidth > 900) {
    tutupBilahSisiHp();
  }
});

function gantiMenuProfil() {
  let menuTurun = document.getElementById("profileDropdown");
  if (menuTurun !== null) {
    menuTurun.classList.toggle("show");
  }
}

window.addEventListener("click", function (e) {
  let menuTurun = document.getElementById("profileDropdown");
  if (menuTurun === null) {
    return;
  }

  let elm = e.target;
  let diDalamProfil = false;

  while (elm !== null) {
    if (elm.classList && elm.classList.contains("profile-wrapper")) {
      diDalamProfil = true;
    }
    elm = elm.parentNode;
  }

  if (diDalamProfil === false) {
    menuTurun.classList.remove("show");
  }
});

function formatRupiah(angka) {
  return "Rp. " + Number(angka).toLocaleString("id-ID");
}

function tampilPaginasi(containerId, halKini, jenis) {
  const wadah = document.getElementById(containerId);

  if (wadah === null) {
    return;
  }

  let halSebelumnya = halKini - 1;
  if (halSebelumnya < 1) {
    halSebelumnya = 1;
  }

  let halBerikutnya = halKini + 1;
  if (halBerikutnya > 3) {
    halBerikutnya = 3;
  }

  let html = "";
  html += '<button class="page-circle" onclick="gantiHal(\'' + jenis + "', " + halSebelumnya + ')">&lt;</button>';

  for (let i = 1; i <= 3; i++) {
    let kelas = "page-circle";

    if (i === halKini) {
      kelas = kelas + " active";
    }

    html += '<button class="' + kelas + '" onclick="gantiHal(\'' + jenis + "', " + i + ')">' + i + "</button>";
  }

  html += '<button class="page-circle" onclick="gantiHal(\'' + jenis + "', " + halBerikutnya + ')">&gt;</button>';

  wadah.innerHTML = html;
}

function tutupModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal !== null) {
    modal.classList.remove("show");
  }
}

function klikLatar(e, modalId) {
  if (e.target && e.target.id === modalId) {
    tutupModal(modalId);
  }
}

function klikLatarResi(e) {
  if (e.target && e.target.id === "modalInputResi") {
    batalModalResi();
  }
}
