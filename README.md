# Flappy_bird_clone
A web-based Flappy Bird clone built using HTML, CSS, and JavaScript. Players control a bird navigating through moving pipes, trying to score as high as possible. The game features a responsive canvas, a start button, keyboard and button controls, high score tracking via localStorage, and customizable bird size and speed.

# 🐥 Flappy Bird Clone (HTML, CSS & JavaScript)

A simple and fun **Flappy Bird** clone built entirely using **HTML5 Canvas**, **CSS**, and **Vanilla JavaScript**.  
The game includes smooth animations, a scoring system, pause/restart controls, and **persistent high scores** using `localStorage`.

---

## 🎮 Features

- 🕹️ **Smooth gameplay** with gravity, jump, and fall mechanics  
- 🐦 **Custom bird image** rendering  
- 🌿 **Randomly generated pipes**  
- 🧮 **Live score and high score tracking** (saved locally)  
- ⏸️ **Pause / Restart functionality**  
- 🖱️ **Mouse and keyboard support**  
- 💾 **No external libraries required**

---

## 🧩 Controls

| Action         | Key / Button          |
|----------------|----------------------|
| Jump / Flap    | `Space` / `W` / `↑` / Flap Button |
| Drop Faster    | `S` / `↓` / Drop Button |
| Pause / Resume | `P` / Pause Button   |
| Restart        | `R` / Restart Button |
| Mouse Control  | Click on `Flap` button |

---

## 🛠️ How to Run

1. **Clone or Download** this repository:
   ```bash
   git clone https://github.com/Prishu01/flappy-bird.git
   cd flappy-bird

2. 
├── index.html
├── style.css
├── script.js
└── bird.png
3. Open index.html in your browser.

## 📁File Structure
flappy/
│
├── index.html        # Main HTML structure
├── style.css         # Game styling
├── script.js         # Core game logic
└── bird.png          # Bird image asset

## 📸 Screenshots

![alt text](image.png)


## 🧠 Logic Overview

1. The game uses an infinite loop powered by requestAnimationFrame().

2. Pipes are generated dynamically every few frames.

3. Bird movement follows physics using gravity and jump force.

4. Collision detection checks overlap between the bird and pipes.

5. When a new high score is achieved, it’s automatically saved using localStorage.


## 🚀 Future Enhancements

1. 🕊️ Add multiple bird skins

2. 🔊 Include sound effects

3. 🌈 Add background animations or day/night mode

4. 🏆 Online leaderboard system



## 🧰 Built With

1. HTML5 Canvas – For rendering graphics

2. CSS3 – For layout and design

3. JavaScript (ES6) – For game logic and interactivity
