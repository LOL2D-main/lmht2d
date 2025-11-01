import Game from '../game/Game.js';
import { Scene } from '../managers/SceneManager.js';
import DomUtils from '../utils/dom.utils.js';
import MenuScene from './MenuScene.js';

export default class GameScene extends Scene {
  setup() {
    this.dom = document.querySelector('#game-scene');
  }

  enter(params = {}) {
    this.roomId = params.roomId;
    this.playerName = params.playerName || localStorage.getItem("displayName") || "Guest";
    this.isHost = params.isHost;

    // Ẩn avatar profile khi vào game
    const profileDiv = document.getElementById("profile-info");
    if (profileDiv) profileDiv.style.display = "none";

    this.dom.style.display = 'block';
    this.canvas = createCanvas(windowWidth, windowHeight).parent('game-scene');
    DomUtils.preventRightClick(this.canvas.elt);

    cursor('assets/cursors/normal.cur');
    pixelDensity(1);
    strokeJoin(ROUND);
    strokeCap(ROUND);
    rectMode(CORNER);
    imageMode(CENTER);

    this.startGame();
  }

 startGame() {
    this.game = new Game();
    this.game.matchTime = 0;
    this.game.sceneManager = this.sceneManager;

    // Nếu player có tên (đăng nhập)
    if (this.playerName && this.playerName !== 'Guest') {
        this.game.player.nameTag = this.playerName;
    }

    // 🔥 Chỉ tăng máu cho player local
    this.game.player.stats.maxHealth.baseValue = 9999999; // Máu tối đa
    this.game.player.stats.health.baseValue = 9999999;    // Máu hiện tại = full

    this.updateLoop();
}

  updateLoop() {
    if (!this.game) return;

    this.game.update();
    this.game.draw();

    // Vẽ tên người chơi ngay trên thanh máu
    if (this.game.player) {
      push();
      textAlign(CENTER);
      textSize(14);
      stroke(0);
      strokeWeight(3);
      fill(255);
      text(
        this.game.player.nameTag || "",
        this.game.player.x, 
        this.game.player.y - (this.game.player.height / 2) - 30
      );
      pop();
    }

    requestAnimationFrame(this.updateLoop.bind(this));
  }

  keyPressed() {
    if (keyCode === 27) {
      this.sceneManager.showScene(MenuScene);
    }
    this.game?.keyPressed?.();
  }

  exit() {
    this.dom.style.display = 'none';
    this.canvas.remove();
    this.game = null;

    // Khi thoát game → hiện lại profile
    const profileDiv = document.getElementById("profile-info");
    if (profileDiv) profileDiv.style.display = "flex";
  }

  windowResized() {
    this.game?.resize(windowWidth, windowHeight);
    resizeCanvas(windowWidth, windowHeight, true);
  }
}
