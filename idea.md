Space is the perfect canvas for a clicker game because the "scale" of the universe mirrors the "infinite growth" of the genre. Let’s move away from just "clicking a rock" and build something with a bit more gravity.

Here is a spec for **"Event Horizon: Singularity."**

---

## 🌌 Theme: Event Horizon
Instead of building a rocket, you **are** a sentient Black Hole. Your goal isn’t to explore the universe, but to consume it.

* **The Clicker:** A swirling, glowing Singularity in the center of the screen.
* **The Currency:** **Mass** (measured in kg, tons, and eventually Solar Masses).
* **The Vibe:** Dark mode aesthetic, neon purples/blues, and ambient "space synth" audio.

---

## 🛠️ Core Gameplay Loop

### 1. Manual Collection (The Click)
* **Action:** Click the Singularity to pull in "Space Dust."
* **Scaling:** As you level up, the Singularity grows visually larger and the "pulse" effect becomes more intense.

### 2. Automated Harvesting (The Orbits)
Instead of "buildings," you have **Gravity Wells** that pull in matter automatically:
* **Asteroid Belt:** Low-cost, consistent mass.
* **Lunar Harvester:** Pulls mass from nearby moons.
* **Planetary Siphon:** Drains gas giants.
* **Star Eater:** Consumes entire suns (high-tier).
* **Galactic Maw:** Swallows entire star clusters.

### 3. Upgrades (The Physics)
* **Hawking Radiation:** Increases mass gained per click.
* **Gravitational Constant:** Multiplies the efficiency of all automated harvesters.
* **Dark Matter Infusion:** A "crit" chance where a click yields 10x mass.
* **Wormhole Routing:** Reduces the "travel time" of matter, increasing CPS (Clicks Per Second).

---

## 🚀 The Prestige System: "The Big Crunch"
When you’ve consumed enough of the local galaxy, the screen begins to white out. You can trigger a **Big Crunch**, collapsing your current universe to start a new one.
* **Reward:** You earn **Antimatter**, a permanent currency used to buy God-tier perks (e.g., "Keep 10% of your harvesters after reset").

---

## 💻 Technical Stack Suggestion
To keep it "simple" but performant for a web game:

| Component | Recommendation | Why? |
| :--- | :--- | :--- |
| **Framework** | **Vue.js** or **React** | Great for binding the "Mass" variable to the UI in real-time. |
| **State Management** | **Pinia** or **Zustand** | Handles the complex math and save-game data easily. |
| **Visuals** | **Canvas API** or **PixiJS** | Better performance for particle effects (stars being sucked in) than standard HTML divs. |
| **Storage** | **LocalStorage** | Keeps the player's progress saved between sessions. |

---

## 📝 Initial Feature List (MVP)
1.  **Main View:** The Singularity with a "Mass" counter.
2.  **Shop Sidebar:** Where players buy "Asteroid Belts" and "Planetary Siphons."
3.  **Achievement Pop-ups:** "Spaghettified!" (First 1,000kg consumed).
4.  **Save/Load Logic:** Game auto-saves every 60 seconds.

---

**Would you like me to draft a basic HTML/JavaScript snippet to show you how the clicking and "auto-mass" math would work?**