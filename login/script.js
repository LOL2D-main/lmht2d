const container = document.getElementById("container");
const registerBtn = document.getElementById("register");
const loginBtn = document.getElementById("login");

// Chuyển form
registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

// Xử lý đăng nhập / đăng ký
document.querySelectorAll('.form-container form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Lưu trạng thái đăng nhập
 // Sau khi người dùng đăng nhập hoặc đăng ký thành công:
localStorage.setItem('isLoggedIn', 'true');

// Có thể lưu avatar từ backend hoặc để mặc định
localStorage.setItem('avatarUrl', 'assets/images/default-avatar.png');

// Quay lại menu
window.location.href = '/index.html';

  });
  document.getElementById('sign-up').addEventListener('click', () => {
    localStorage.setItem('isLoggedIn', 'true');
    const name = prompt("Nhập tên hiển thị của bạn:");
    localStorage.setItem('displayName', name || 'Player');
    window.location.href = '../index.html';
});

document.getElementById('sign-in').addEventListener('click', () => {
    localStorage.setItem('isLoggedIn', 'true');
    const name = prompt("Nhập tên hiển thị của bạn:");
    localStorage.setItem('displayName', name || 'Player');
    window.location.href = '../index.html';
});document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("login-btn");
  const profileContainer = document.getElementById("profile-container");
  const profileAvatar = document.getElementById("profile-avatar");
  const profileName = document.getElementById("profile-name");

  const displayNamePopup = document.getElementById("display-name-popup");
  const displayNameInput = document.getElementById("display-name-input");
  const saveDisplayNameBtn = document.getElementById("save-display-name");

  // Kiểm tra trạng thái đăng nhập
  if (localStorage.getItem("isLoggedIn") === "true") {
    showProfile();
  }

  // Nút đăng nhập → sang trang login
  loginBtn.addEventListener("click", () => {
    // Ở đây demo → login luôn mà không cần qua trang khác
    // Sau khi đăng nhập thành công
localStorage.setItem("isLoggedIn", "true");
localStorage.setItem("needNamePrompt", "true"); // Để quay lại menu hỏi tên
window.location.href = "../index.html";

  });

  // Lưu tên hiển thị
  saveDisplayNameBtn.addEventListener("click", () => {
    const name = displayNameInput.value.trim();
    if (name) {
      localStorage.setItem("displayName", name);
      localStorage.setItem("avatar", "https://i.pravatar.cc/150?u=" + name); // random avatar
      displayNamePopup.classList.add("hidden");
      showProfile();
    }
  });

  function showProfile() {
    profileContainer.classList.remove("hidden");
    loginBtn.classList.add("hidden");

    profileName.textContent = localStorage.getItem("displayName") || "Player";
    profileAvatar.src = localStorage.getItem("avatar") || "https://i.pravatar.cc/150";
  }
});


});

