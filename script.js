/* ================= DATA ================= */
function getData(key) {
    try {
        let data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

let pemasukan = getData("pemasukan");
let pengeluaran = getData("pengeluaran");

/* ================= FORMAT ================= */
function formatRupiah(angka){
    return "Rp " + angka.toLocaleString("id-ID");
}

function formatTanggal() {
    return new Date().toLocaleDateString("id-ID");
}

/* ================= LOGIN ================= */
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

    
    showPage("pemasukan");
}

function logout() {
    localStorage.removeItem("login");
    document.cookie = "user=; max-age=0";
    location.reload();
}

/* ================= NAVIGASI (pushState) ================= */
function showPage(pageId) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(function(p){
        p.style.display = "none";
    });

    const target = document.getElementById(pageId);

    if(target){
        target.style.display = "block";
        history.pushState({page: pageId}, "", "#" + pageId);
    } else {
        console.error("Page tidak ditemukan:", pageId);
    }
}

/* ================= DARK MODE + COOKIE ================= */
function toggleDarkMode() {
    document.body.classList.toggle("dark");

    let mode = document.body.classList.contains("dark") ? "dark" : "light";
    document.cookie = "mode=" + mode + "; max-age=86400; path=/";
}

/* ================= ASYNC LOAD ================= */
async function loadDataAsync(){
    return new Promise(resolve=>{
        setTimeout(()=> resolve(true),300);
    });
}

/* ================= EVENT ================= */
document.addEventListener("updateData", function(){
    renderAll();
});

/* ================= INPUT ================= */
document.addEventListener("DOMContentLoaded", async function(){

    await loadDataAsync();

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

        document.dispatchEvent(new Event("updateData"));
        this.reset();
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

        document.dispatchEvent(new Event("updateData"));
        this.reset();
    });

});

/* ================= HAPUS DATA ================= */
function hapusPemasukan(index){
    pemasukan.splice(index,1);
    saveData("pemasukan", pemasukan);
    document.dispatchEvent(new Event("updateData"));
}

function hapusPengeluaran(index){
    pengeluaran.splice(index,1);
    saveData("pengeluaran", pengeluaran);
    document.dispatchEvent(new Event("updateData"));
}

/* ================= RENDER ================= */
function renderPemasukan() {
    const tabel = document.getElementById("tabelPemasukan");

    tabel.innerHTML = "<tr><th>No</th><th>Tanggal</th><th>Keterangan</th><th>Nominal</th><th>Aksi</th></tr>";

    pemasukan.forEach((item, i) => {
        tabel.innerHTML += `
        <tr>
            <td>${i+1}</td>
            <td>${item.tanggal}</td>
            <td>${item.ket}</td>
            <td>${formatRupiah(item.nominal)}</td>
            <td><button onclick="hapusPemasukan(${i})">Hapus</button></td>
        </tr>`;
    });
}

function renderPengeluaran() {
    const tabel = document.getElementById("tabelPengeluaran");

    tabel.innerHTML = "<tr><th>No</th><th>Tanggal</th><th>Keterangan</th><th>Nominal</th><th>Aksi</th></tr>";

    pengeluaran.forEach((item, i) => {
        tabel.innerHTML += `
        <tr>
            <td>${i+1}</td>
            <td>${item.tanggal}</td>
            <td>${item.ket}</td>
            <td>${formatRupiah(item.nominal)}</td>
            <td><button onclick="hapusPengeluaran(${i})">Hapus</button></td>
        </tr>`;
    });
}

/* ================= RINGKASAN ================= */
function updateRingkasan() {
    const totalMasuk = pemasukan.reduce((a,b)=>a+b.nominal,0);
    const totalKeluar = pengeluaran.reduce((a,b)=>a+b.nominal,0);
    const saldo = totalMasuk - totalKeluar;

    document.getElementById("totalPemasukan").innerText = formatRupiah(totalMasuk);
    document.getElementById("totalPengeluaran").innerText = formatRupiah(totalKeluar);

    document.querySelectorAll("#saldo").forEach(el => {
        el.innerText = formatRupiah(saldo);
        el.style.color = saldo < 0 ? "red" : "green";
    });
}

/* ================= RENDER ALL ================= */
function renderAll(){
    renderPemasukan();
    renderPengeluaran();
    updateRingkasan();
}

function exportCSV() {
    let data = [...pemasukan.map(p => ({...p, tipe:"Pemasukan"})),
                ...pengeluaran.map(p => ({...p, tipe:"Pengeluaran"}))];

    let csv = "Tipe,Tanggal,Keterangan,Nominal\n";

    data.forEach(d => {
        csv += `${d.tipe},${d.tanggal},${d.ket},${d.nominal}\n`;
    });

    let blob = new Blob([csv], { type: "text/csv" });
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "data_tabungan.csv";
    a.click();
}

/* ================= AUTO LOGIN ================= */
if(localStorage.getItem("login")){
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("dashboardSection").style.display = "block";
    renderAll();

  
    showPage("pemasukan");
}
