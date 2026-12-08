// ========================================
// DASHBOARD JAVASCRIPT
// ========================================


// ========================================
// FUNCTION TAMPILKAN PRODUK
// ========================================

function tampilkanProduk(dataProduk = products) {

  // Mengambil elemen tbody berdasarkan ID
  const productTableBody =
    document.getElementById("productTableBody");


  // Kosongkan isi tabel terlebih dahulu
  productTableBody.innerHTML = "";


  // Mengecek apakah data produk kosong
  if (dataProduk.length === 0) {

    productTableBody.innerHTML = `
      <tr>
        <td
          colspan="6"
          class="px-6 py-8 text-center text-slate-500"
        >
          Produk tidak ditemukan.
        </td>
      </tr>
    `;

    return;
  }


  // Variabel untuk menampung HTML
  let output = "";


  // Perulangan menggunakan forEach
  dataProduk.forEach(function(product) {

    // Menentukan warna status
    let statusClass = "";

    if (product.status === "Active") {

      statusClass =
        "bg-emerald-100 text-emerald-700";

    } else {

      statusClass =
        "bg-red-100 text-red-700";

    }


    // Membuat baris tabel menggunakan template literal
    output += `

      <tr class="hover:bg-slate-50/80 transition">

        <!-- ID -->
        <td class="px-6 py-4 font-medium">
          ${product.id}
        </td>


        <!-- PRODUCT NAME -->
        <td class="px-6 py-4 font-bold text-slate-900">
          ${product.name}
        </td>


        <!-- CATEGORY -->
        <td class="px-6 py-4">
          ${product.category}
        </td>


        <!-- PRICE -->
        <td class="px-6 py-4 font-semibold text-slate-800">
          $${product.price.toLocaleString("id-ID")}
        </td>


        <!-- STOCK -->
        <td class="px-6 py-4">
          ${product.stock}
        </td>


        <!-- STATUS -->
        <td class="px-6 py-4">

          <span
            class="px-3 py-1 ${statusClass} text-xs font-semibold rounded-full"
          >
            ${product.status}
          </span>

        </td>

      </tr>

    `;
  });


  // Memasukkan hasil ke dalam tbody
  productTableBody.innerHTML = output;
}



// ========================================
// MENAMPILKAN TOTAL PRODUK
// ========================================

function tampilkanTotalProduk() {

  const totalProduk =
    document.getElementById("totalProduk");


  totalProduk.textContent =
    products.length;
}



// ========================================
// MENAMPILKAN PRODUK HAMPIR HABIS
// ========================================

function tampilkanProdukHampirHabis() {

  const lowStockList =
    document.getElementById("lowStockList");

  const produkHampirHabis =
    document.getElementById("produkHampirHabis");


  // Filter produk yang stoknya kurang dari 10
  const lowStockProducts =
    products.filter(function(product) {

      return product.stock < 10;

    });


  // Menampilkan jumlah produk hampir habis
  produkHampirHabis.textContent =
    lowStockProducts.length;


  // Kosongkan list
  lowStockList.innerHTML = "";


  // Jika tidak ada produk
  if (lowStockProducts.length === 0) {

    lowStockList.innerHTML = `

      <li class="p-3 bg-slate-50 rounded-xl text-sm text-slate-500">
        Tidak ada produk yang hampir habis.
      </li>

    `;

    return;
  }


  // Menampilkan produk hampir habis
  lowStockProducts.forEach(function(product) {

    lowStockList.innerHTML += `

      <li class="flex items-center justify-between p-3 bg-slate-50 rounded-xl">

        <span class="font-medium text-slate-800 text-sm">
          ${product.name}
        </span>

        <span class="px-2.5 py-1 bg-red-100 text-red-600 font-bold text-xs rounded-lg">
          ${product.stock} stok
        </span>

      </li>

    `;

  });

}



// ========================================
// SEARCH PRODUK
// ========================================

const searchProduct =
  document.getElementById("searchProduct");


searchProduct.addEventListener("input", function() {

  // Mengambil kata yang diketik user
  const keyword =
    searchProduct.value.toLowerCase();


  // Filter berdasarkan nama atau kategori
  const hasilPencarian =
    products.filter(function(product) {

      return (
        product.name.toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword) ||
        product.id.toLowerCase().includes(keyword)
      );

    });


  // Tampilkan hasil pencarian
  tampilkanProduk(hasilPencarian);

});



// ========================================
// SEARCH PESANAN
// ========================================

const searchOrder =
  document.getElementById("searchOrder");


searchOrder.addEventListener("input", function() {

  const keyword =
    searchOrder.value.toLowerCase();


  const rows =
    document.querySelectorAll("#orderTableBody tr");


  rows.forEach(function(row) {

    const text =
      row.textContent.toLowerCase();


    if (text.includes(keyword)) {

      row.style.display = "";

    } else {

      row.style.display = "none";

    }

  });

});



// ========================================
// LOGOUT
// ========================================

const logoutButton =
  document.getElementById("logoutButton");


logoutButton.addEventListener("click", function() {

  const yakin =
    confirm("Apakah kamu yakin ingin logout?");


  if (yakin) {

    alert("Berhasil logout!");

    // Kalau sudah punya halaman login,
    // bisa diganti menjadi:
    // window.location.href = "login.html";

  }

});



// ========================================
// DATA USER
// ========================================

const userName =
  document.getElementById("userName");

const welcomeName =
  document.getElementById("welcomeName");

const userAvatar =
  document.getElementById("userAvatar");


const namaAdmin = "Admin Utama";


// Menampilkan nama admin
userName.textContent =
  namaAdmin;


// Menampilkan nama pada ucapan
welcomeName.textContent =
  namaAdmin;


// Mengambil huruf pertama nama
userAvatar.textContent =
  namaAdmin.charAt(0);



// ========================================
// MENJALANKAN FUNCTION
// ========================================

// Menampilkan data produk
tampilkanProduk();


// Menampilkan jumlah produk
tampilkanTotalProduk();


// Menampilkan produk hampir habis
tampilkanProdukHampirHabis();