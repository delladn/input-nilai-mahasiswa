// Import koneksi Firestore dari firebase-config.js
import { db } from "./firebase-config.js";
import { collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

// Fungsi validasi input form
function validasiInput(nim, nama, matkul, nilai) {
  if (!nim || !nama || !matkul || nilai === "") {
    alert("⚠️ Semua data harus diisi!");
    return false;
  }
  const n = Number(nilai);
  if (n < 0 || n > 100) {
    alert("⚠️ Nilai harus antara 0–100!");
    return false;
  }
  return true;
}

// Fungsi untuk menyimpan data ke Firestore
async function simpanData(event) {
  event.preventDefault();

  const nim = document.getElementById("nim").value.trim();
  const nama = document.getElementById("nama").value.trim();
  const matkul = document.getElementById("matkul").value.trim();
  const nilai = document.getElementById("nilai").value.trim();

  if (!validasiInput(nim, nama, matkul, nilai)) return;

  try {
    await addDoc(collection(db, "nilai_mahasiswa"), {
      nim,
      nama,
      matakuliah: matkul,
      nilai,
    });
    alert("✅ Data berhasil disimpan ke Firebase!");
    document.getElementById("nilaiForm").reset();
    loadData();
  } catch (error) {
    console.error("❌ Gagal menyimpan data:", error);
    alert("Gagal menyimpan data ke Firebase!");
  }
}

// Fungsi untuk menampilkan data dari Firestore
async function loadData() {
  const dataBody = document.getElementById("dataBody");
  dataBody.innerHTML = "";

  try {
    const querySnapshot = await getDocs(collection(db, "nilai_mahasiswa"));
    if (querySnapshot.empty) {
      dataBody.innerHTML = `
        <tr>
          <td colspan="4" style="text-align:center;">Belum ada data tersimpan.</td>
        </tr>`;
      return;
    }

    querySnapshot.forEach((doc) => {
      const data = doc.data();
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${data.nim}</td>
        <td>${data.nama}</td>
        <td>${data.matakuliah}</td>
        <td>${data.nilai}</td>
      `;
      dataBody.appendChild(tr);
    });
  } catch (error) {
    console.error("❌ Gagal mengambil data:", error);
  }
}

// Event listener untuk form dan tombol
document.getElementById("nilaiForm").addEventListener("submit", simpanData);
document.getElementById("tampilBtn").addEventListener("click", loadData);

// Muat data otomatis saat halaman dibuka
window.onload = loadData;
