import React, { useState } from "react";
import { ref, set, get, child, onValue } from "firebase/database";
import { database } from "./firebase";

function App() {
  const [roomIdInput, setRoomIdInput] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [currentRoom, setCurrentRoom] = useState(null);

  // Tạo ID ngẫu nhiên 6 số
  const generateRoomId = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  // Tạo phòng
  const createRoom = () => {
    if (!playerName) {
      alert("Nhập tên của bạn trước!");
      return;
    }
    const roomId = generateRoomId();
    set(ref(database, `rooms/${roomId}`), {
      host: playerName,
      players: {
        [playerName]: { ready: false }
      }
    });
    setCurrentRoom(roomId);
    alert(`Tạo phòng thành công! ID: ${roomId}`);
  };

  // Tham gia phòng
  const joinRoom = async () => {
    if (!playerName || !roomIdInput) {
      alert("Nhập tên và ID phòng!");
      return;
    }
    const roomRef = ref(database);
    const snapshot = await get(child(roomRef, `rooms/${roomIdInput}`));
    if (snapshot.exists()) {
      // Cập nhật dữ liệu người chơi mới
      set(ref(database, `rooms/${roomIdInput}/players/${playerName}`), { ready: false });
      setCurrentRoom(roomIdInput);
      alert(`Tham gia phòng ${roomIdInput} thành công!`);
    } else {
      alert("Phòng không tồn tại!");
    }
  };

  // Lắng nghe cập nhật trong phòng
  React.useEffect(() => {
    if (currentRoom) {
      const playersRef = ref(database, `rooms/${currentRoom}/players`);
      onValue(playersRef, (snapshot) => {
        console.log("Cập nhật người chơi:", snapshot.val());
      });
    }
  }, [currentRoom]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Game Online</h1>
      <input
        type="text"
        placeholder="Tên của bạn"
        value={playerName}
        onChange={(e) => setPlayerName(e.target.value)}
      />
      <br /><br />

      <button onClick={createRoom}>Tạo phòng</button>
      <br /><br />

      <input
        type="text"
        placeholder="Nhập ID phòng"
        value={roomIdInput}
        onChange={(e) => setRoomIdInput(e.target.value)}
      />
      <button onClick={joinRoom}>Tham gia phòng</button>

      {currentRoom && <h3>Đang ở phòng: {currentRoom}</h3>}
    </div>
  );
}

export default App;
