// src/scenes/MenuScene.js
import { Scene } from '../managers/SceneManager.js';
import DomUtils from '../utils/dom.utils.js';
import GameScene from './GameScene.js';
import { generateRoomId, createRoom, joinRoom, roomExists } from '../../lol2d-firebase/src/firebase.js';

export default class MenuScene extends Scene {
  setup() {
    this.menuSceneDiv = document.querySelector('#menu-scene');
    this.background = document.querySelector('#menu-scene .background');
    this.playBtn = document.querySelector('#play-btn');
    this.joinBtn = document.querySelector('#join-btn');
    this.fullscreenBtn = document.querySelector('#fullscreen-btn');
    this.loginBtn = document.getElementById('login-btn');
    this.menuAvatar = document.getElementById('menu-avatar');
    this.menuName = document.getElementById('menu-name');

    // --- Xử lý login ---
    if (this.loginBtn) {
      this.loginBtn.addEventListener('click', () => {
        window.location.href = './login/index.html';
      });
    }

    // Nếu vừa login xong thì hỏi tên hiển thị
    if (localStorage.getItem('isLoggedIn') === 'true' && localStorage.getItem('needNamePrompt') === 'true') {
      const name = prompt('Nhập tên hiển thị của bạn:');
      localStorage.setItem('displayName', name && name.trim() ? name.trim() : 'Player');
      localStorage.setItem('avatarUrl', 'assets/images/default-avatar.png');
      localStorage.removeItem('needNamePrompt');
    }

    // Nếu đã đăng nhập → hiển thị avatar + tên, ẩn nút login
    if (localStorage.getItem('isLoggedIn') === 'true') {
      const avatarUrl = localStorage.getItem('avatarUrl') || 'assets/images/default-avatar.png';
      const displayName = localStorage.getItem('displayName') || 'Player';
      if (this.menuAvatar && this.menuName) {
        this.menuAvatar.src = avatarUrl;
        this.menuName.textContent = displayName;
      }
      if (this.loginBtn) {
        this.loginBtn.style.display = 'none';
      }
    }

    // Popup join
    this.joinPopup = document.querySelector('#join-popup');
    this.roomIdInput = document.querySelector('#room-id-input');
    this.joinRoomBtn = document.querySelector('#join-room-btn');
    this.closePopupBtn = document.querySelector('#close-popup-btn');

    // Nút tạo phòng
    this.playBtn?.addEventListener('click', async () => {
      const playerName = localStorage.getItem('displayName') || 'Guest';
      const roomId = generateRoomId();
      try {
        await createRoom(roomId, playerName);
        alert(`Tạo phòng thành công!\nID phòng: ${roomId}`);
        this.sceneManager.showScene(GameScene, { roomId, playerName, isHost: true });
      } catch (err) {
        console.error(err);
        alert('Tạo phòng thất bại.');
      }
    });

    // Nút mở popup join
    this.joinBtn?.addEventListener('click', () => {
      this.roomIdInput.value = '';
      this.joinPopup.classList.remove('hidden');
      setTimeout(() => this.roomIdInput.focus(), 50);
    });

    // Đóng popup
    this.closePopupBtn?.addEventListener('click', () => {
      this.joinPopup.classList.add('hidden');
    });

    // Xác nhận join phòng
    this.joinRoomBtn?.addEventListener('click', async () => {
      const playerName = localStorage.getItem('displayName') || 'Guest';
      const id = (this.roomIdInput.value || '').trim();
      if (id.length !== 6) {
        alert('Vui lòng nhập đúng 6 số!');
        return;
      }
      try {
        const exists = await roomExists(id);
        if (!exists) {
          alert('Phòng không tồn tại.');
          return;
        }
        await joinRoom(id, playerName);
        this.joinPopup.classList.add('hidden');
        this.sceneManager.showScene(GameScene, { roomId: id, playerName, isHost: false });
      } catch (err) {
        console.error(err);
        alert('Lỗi khi tham gia phòng.');
      }
    });

    // Fullscreen
    this.fullscreenBtn?.addEventListener('click', () => {
      let isFullscreen = DomUtils.toggleFullscreen();
      this.fullscreenBtn.innerHTML = isFullscreen
        ? '<i class="fas fa-compress"></i>'
        : '<i class="fas fa-expand"></i>';
    });

    DomUtils.preventZoom();
  }

  enter() {
    this.menuSceneDiv.style.display = 'flex';
    this.nextBackground();
    this.interval = setInterval(() => this.nextBackground(), 5000);
  }

  nextBackground() {
    const maxIndex = 6;
    if (this.currentBgIndex === undefined) {
      this.currentBgIndex = Math.floor(Math.random() * maxIndex) + 1;
    } else {
      this.currentBgIndex++;
      if (this.currentBgIndex > maxIndex) this.currentBgIndex = 1;
    }
    this.background.style.backgroundImage = `url("./assets/images/others/menu-bg-${this.currentBgIndex}.jpg")`;
    this.background.style.backgroundSize = 'cover';
    this.background.style.backgroundPosition = 'center';
  }

  exit() {
    this.menuSceneDiv.style.display = 'none';
    clearInterval(this.interval);
  }
}
