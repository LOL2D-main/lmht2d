// firebase.js (chạy trực tiếp trong trình duyệt)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, set, get, onValue, update }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCuf20eGJGhhRo06RieuyUWkuKV7dd2jd4",
  authDomain: "lol-2d.firebaseapp.com",
  databaseURL: "https://lol-2d-default-rtdb.firebaseio.com",
  projectId: "lol-2d",
  storageBucket: "lol-2d.firebasestorage.app",
  messagingSenderId: "123699523417",
  appId: "1:123699523417:web:8c29981cc30ad74e8ba648"
};

// Init Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// =========================
// Các hàm hỗ trợ multiplayer
// =========================

// Tạo ID phòng ngẫu nhiên (6 số)
export function generateRoomId() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Tạo phòng
export function createRoom(roomId, hostName) {
  return set(ref(database, `rooms/${roomId}`), {
    host: hostName,
    players: {
      [hostName]: { ready: false }
    }
  });
}

// Tham gia phòng
export function joinRoom(roomId, playerName) {
  return update(ref(database, `rooms/${roomId}/players`), {
    [playerName]: { ready: false }
  });
}

// Kiểm tra phòng tồn tại
export async function roomExists(roomId) {
  const snapshot = await get(ref(database, `rooms/${roomId}`));
  return snapshot.exists();
}

// Đặt trạng thái ready cho player
export function setPlayerReady(roomId, playerName, isReady) {
  return update(ref(database, `rooms/${roomId}/players/${playerName}`), {
    ready: isReady
  });
}

// Lắng nghe dữ liệu phòng
export function listenRoom(roomId, callback) {
  const roomRef = ref(database, `rooms/${roomId}`);
  onValue(roomRef, (snapshot) => {
    callback(snapshot.val());
  });
}

// Xuất database nếu cần
export { database };
