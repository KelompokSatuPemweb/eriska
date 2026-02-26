let totalPemasukan = 0;
let totalPengeluaran = 0;
let noPemasukan = 1;
let noPengeluaran = 1;

function formatTanggal() {
    const now = new Date();
    return now.toLocaleDateString("id-ID");
}

function tambahPemasukan() {
    const nominal = document.getElementById("pemasukanNominal").value;
    const keterangan = document.getElementById("pemasukanKeterangan").value;

    if (nominal === "" || nominal <= 0) {
        alert("Nominal pemasukan harus diisi");
        return;
    }

    const tabel = document.getElementById("tabelPemasukan");
    const row = tabel.insertRow();

    row.insertCell(0).innerText = noPemasukan++;
    row.insertCell(1).innerText = formatTanggal();
    row.insertCell(2).innerText = keterangan || "-";
    row.insertCell(3).innerText = nominal;

    totalPemasukan += parseInt(nominal);
    updateRingkasan();

    document.getElementById("formPemasukan").reset();
}

function tambahPengeluaran() {
    const nominal = document.getElementById("pengeluaranNominal").value;
    const keterangan = document.getElementById("pengeluaranKeterangan").value;

    if (nominal === "" || nominal <= 0) {
        alert("Nominal pengeluaran harus diisi");
        return;
    }

    const tabel = document.getElementById("tabelPengeluaran");
    const row = tabel.insertRow();

    row.insertCell(0).innerText = noPengeluaran++;
    row.insertCell(1).innerText = formatTanggal();
    row.insertCell(2).innerText = keterangan || "-";
    row.insertCell(3).innerText = nominal;

    totalPengeluaran += parseInt(nominal);
    updateRingkasan();

    document.getElementById("formPengeluaran").reset();
}

function updateRingkasan() {
    document.getElementById("totalPemasukan").innerText = totalPemasukan;
    document.getElementById("totalPengeluaran").innerText = totalPengeluaran;
    document.getElementById("saldoAkhir").innerText =
        totalPemasukan - totalPengeluaran;
}
