function getData(key) {
    let data;

    try {
        data = JSON.parse(localStorage.getItem(key));
    } catch {
        data = null;
    }

    if (!Array.isArray(data)) {
        data = [];
    }

    return data;
}

function saveData(key, value) {
    if (!Array.isArray(value)) {
        console.error("Data harus array");
        return;
    }

    localStorage.setItem(key, JSON.stringify(value));
}

let pemasukan = getData("pemasukan");
let pengeluaran = getData("pengeluaran");
/* FORMAT */
function formatRupiah(angka){
    return "Rp " + angka.toLocaleString("id-ID");
}

/* LOGIN */
function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (!user || !pass) {
        alert("Isi username dan password!");
        return;
    }

    localStorage.setItem("login", "true");

    document.getElementById("loginSection").style.display = "none";
    document.getElementById("dashboardSection").style.display = "block";

    renderAll();
}

/* LOGOUT (DATA TIDAK HILANG) */
function logout() {
    localStorage.removeItem("login");
    location.reload();
}

/* NAVIGASI */
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(p => p.style.display = "none");
    document.getElementById(pageId).style.display = "block";
}

/* TANGGAL */
function formatTanggal() {
    return new Date().toLocaleDateString("id-ID");
}

/* PEMASUKAN */
document.addEventListener("DOMContentLoaded", function(){

    document.getElementById("formPemasukan").addEventListener("submit", function(e){
        e.preventDefault();

        const nominal = parseInt(document.getElementById("pemasukanNominal").value);
        const ket = document.getElementById("keteranganPemasukan").value;

        if (!nominal || nominal < 5000) {
            alert("Minimal Rp 5.000");
            return;
        }

        pemasukan.push({tanggal: formatTanggal(), ket, nominal});
        saveData("pemasukan", pemasukan);

        this.reset();
        renderAll();
    });

    document.getElementById("formPengeluaran").addEventListener("submit", function(e){
        e.preventDefault();

        const nominal = parseInt(document.getElementById("pengeluaranNominal").value);
        const ket = document.getElementById("keteranganPengeluaran").value;

        if (!nominal || nominal < 5000) {
            alert("Minimal Rp 5.000");
            return;
        }

        pengeluaran.push({tanggal: formatTanggal(), ket, nominal});
        saveData("pengeluaran", pengeluaran);

        this.reset();
        renderAll();
    });

});

/* RENDER */
function renderPemasukan() {
    const tabel = document.getElementById("tabelPemasukan");
    tabel.innerHTML = "<tr><th>No</th><th>Tanggal</th><th>Keterangan</th><th>Nominal</th></tr>";

    pemasukan.forEach((item, i) => {
        tabel.innerHTML += `
        <tr>
            <td>${i+1}</td>
            <td>${item.tanggal}</td>
            <td>${item.ket}</td>
            <td>${formatRupiah(item.nominal)}</td>
        </tr>`;
    });
}

function renderPengeluaran() {
    const tabel = document.getElementById("tabelPengeluaran");
    tabel.innerHTML = "<tr><th>No</th><th>Tanggal</th><th>Keterangan</th><th>Nominal</th></tr>";

    pengeluaran.forEach((item, i) => {
        tabel.innerHTML += `
        <tr>
            <td>${i+1}</td>
            <td>${item.tanggal}</td>
            <td>${item.ket}</td>
            <td>${formatRupiah(item.nominal)}</td>
        </tr>`;
    });
}

/* SALDO */
function updateRingkasan() {
    const totalMasuk = pemasukan.reduce((a,b)=>a+b.nominal,0);
    const totalKeluar = pengeluaran.reduce((a,b)=>a+b.nominal,0);
    const saldo = totalMasuk - totalKeluar;

    document.getElementById("totalPemasukan").innerText = formatRupiah(totalMasuk);
    document.getElementById("totalPengeluaran").innerText = formatRupiah(totalKeluar);

    document.querySelectorAll("#saldo").forEach(el => {
        el.innerText = formatRupiah(saldo);
    });
}

/* RENDER ALL */
function renderAll(){
    renderPemasukan();
    renderPengeluaran();
    updateRingkasan();
}

/* AUTO LOGIN */
if(localStorage.getItem("login")){
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("dashboardSection").style.display = "block";
    renderAll();
}
function toggleDarkMode() {
    document.body.classList.toggle("dark");

    // simpan ke localStorage biar keinget
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("darkMode", "on");
    } else {
        localStorage.setItem("darkMode", "off");
    }
}
if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark");
}