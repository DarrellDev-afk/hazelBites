const HRG_UKR = {
  "350 Gram": 125000,
  "500 Gram": 175000,
  "750 Gram": 225000
};

const KRJ_AWAL = [
  { slug: "kue-nastar-original", name: "Kue Kacang", size: "350 Gram", qty: 1, price: 125000, checked: true },
  { slug: "cookies-cokelat", name: "Cookies Cokelat", size: "350 Gram", qty: 1, price: 125000, checked: true },
  { slug: "kue-kacang-cokelat", name: "Kue Kacang Cokelat", size: "500 Gram", qty: 1, price: 175000, checked: true },
  { slug: "kurma-kacang", name: "Kurma Kacang", size: "750 Gram", qty: 1, price: 225000, checked: true }
];

function ambilElmId(id) {
  return document.getElementById(id);
}

function ambilElmKelas(nmKelas) {
  return document.getElementsByClassName(nmKelas);
}

function ambilElmTag(nmTag) {
  return document.getElementsByTagName(nmTag);
}

function ambilElm(selektor) {
  return document.querySelector(selektor);
}

function ambilSemuaElm(selektor) {
  return document.querySelectorAll(selektor);
}

function formatRupiah(angka) {
  let nilai = Number(angka);

  if (isNaN(nilai)) {
    nilai = 0;
  }

  if (nilai < 0) {
    nilai = 0;
  }

  return "Rp " + nilai.toLocaleString("id-ID");
}

function amankanHtml(teks) {
  let hasil = "" + teks;
  hasil = hasil.split("&").join("&amp;");
  hasil = hasil.split("<").join("&lt;");
  hasil = hasil.split(">").join("&gt;");
  hasil = hasil.split('"').join("&quot;");
  hasil = hasil.split("'").join("&#39;");
  return hasil;
}

let pewaktuNotif = null;

function tampilkanNotif(pesan) {
  const notif = ambilElm("[data-toast]");
  if (notif === null) {
    return;
  }

  notif.textContent = pesan;
  notif.classList.add("show");

  if (pewaktuNotif !== null) {
    clearTimeout(pewaktuNotif);
  }

  pewaktuNotif = setTimeout(function () {
    notif.classList.remove("show");
  }, 2200);
}

function hitungJmlKrj() {
  let krj = KRJ_AWAL;
  if (typeof dftKrj !== "undefined" && dftKrj !== null) {
    krj = dftKrj;
  }

  let jml = 0;

  for (let item of krj) {
    jml += item.qty;
  }
  return jml;
}

function perbaruiJmlKrj() {
  const lencana = ambilElm("[data-cart-count]");
  if (lencana === null) {
    return;
  }

  let jml = hitungJmlKrj();
  if (jml > 99) {
    lencana.textContent = "99+";
  } else {
    lencana.textContent = "" + jml;
  }

  if (jml === 0) {
    lencana.hidden = true;
  } else {
    lencana.hidden = false;
  }
}

function ambilParameterUrl(nm) {
  let kueri = window.location.search;
  if (kueri.length < 2) {
    return "";
  }

  kueri = kueri.substring(1);
  const dft = kueri.split("&");

  let hasilNilai = "";
  dft.forEach(function (item) {
    const pasangan = item.split("=");
    if (pasangan[0] === nm) {
      let nilai = pasangan[1];
      if (typeof nilai === "undefined") {
        nilai = "";
      }
      hasilNilai = decodeURIComponent(nilai);
    }
  });

  return hasilNilai;
}

function ubahKeGram(ukr) {
  if (!ukr) {
    return "300g";
  }

  let hasil = ukr.split(" ").join("");
  const kecil = hasil.toLowerCase();
  const posisi = kecil.indexOf("gram");

  if (posisi !== -1) {
    hasil = hasil.substring(0, posisi) + "g";
  }

  return hasil;
}

perbaruiJmlKrj();
