document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      // Ambil input dan bersihkan spasi tambahan (.trim())
      const emailInput = document
        .getElementById("email")
        .value.trim()
        .toLowerCase();
      const passwordInput = document.getElementById("password").value.trim();
      const errorMessage = document.getElementById("errorMessage");

      // Ambil pengguna dari database static + registered users di localStorage jika ada
      const registeredUsers =
        JSON.parse(localStorage.getItem("registeredUsers")) || [];
      const allUsers = [...users, ...registeredUsers];

      // Cari pengguna yang sesuai
      const user = allUsers.find(function (u) {
        return (
          u.email.toLowerCase() === emailInput && u.password === passwordInput
        );
      });

      if (user) {
        // Simpan data session login
        localStorage.setItem("loginUser", JSON.stringify(user));

        // Redirect sesuai Hak Akses / Role
        if (user.role === "admin") {
          window.location.href = "dashboard.html";
        } else {
          window.location.href = "index.html";
        }
      } else {
        errorMessage.textContent = "Email atau password salah.";
      }
    });
  }
});
