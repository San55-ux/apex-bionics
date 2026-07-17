# Apex Bionics Portal | Bipedal Humanoid Robotics & Medical Rehabilitation

Apex Bionics is a responsive, deep-tech mechatronics landing portal presenting two equal-weight bionic engineering divisions: **Humanoid Robotics (Apex-H1)** and **Bionic Rehabilitation Devices (Apex-R1)**.

The project features a visual-balanced hero split layout, a real-time diagnostics control dashboard, interactive hotspot component specifications, mechatronic pillars grid, mechatronics alignment matrix, and a detailed technical documentation subpage.

---

## 🚀 Key Features

1. **Fluid Flex-Row Split Hero**: Stretches 50/50 vertically on desktop viewports. Hovering over either division expands the panel to 55% with scaling transitions, presenting the divisions with equal visual weight.
2. **Operations Diagnostics Dashboard**:
   - **Interactive Calibration Knobs**: Adjust "Torque Limit Scale" or "Telemetry Sampling Rate" ranges via sliders to recalibrate simulated mechatronics data dynamically.
   - **Dynamic Progress Indicators**: Inline visual progress bars that sync width percentages to real-time values (battery, torque, stabilizer alignment, and temperature).
   - **Unix Terminal Console**: mac-style terminal header (with window control dots) printing simulated sensor logs in real-time.
   - **Glow SVG telemetry curves**: Live wave graphs styled with glowing SVG filters.
3. **Optimized Hotspots Specs Viewer**: Absolute-positioned radar hotspots on the mechatronic models. Click targets are expanded to 44px x 44px (touch target standard) to ensure effortless tapping on mobile and desktop.
4. **Technical Documentation Hub (`details.html`)**: Detailed technical page routing all footer links. Includes clinical certifications (ISO 13485), mechatronic joint configs, EMG cuffs, and academic Research SDK specifications.

---

## 📂 File Structure

* `index.html` - Main landing page layout and semantic grids.
* `details.html` - Sub-page containing detailed technical specifications.
* `style.css` - Custom light-theme design variables, hover keyframes, and media queries.
* `app.js` - Telemetry loop simulators, SVG charting logic, and hotspot bindings.
* `assets/` - High-fidelity 3D assets:
  - `humanoid_robot.png` - Clean Apex-H1 humanoid torso graphic (transparent mix-blend).
  - `rehab_exoskeleton.png` - Apex-R1 leg orthosis bionic exoskeleton.
  - `actuator_joint.png` - Brushed mechatronic joint actuator casing.
  - `emg_sensor_band.png` - EMG fabric sensor band.
  - `gait_analysis.png` - Skeletal leg wireframe walking vector analysis.
* `AI_USAGE.md` - Documentation detailing AI conceptual design, code generation, and assets rendering.

---

## 💻 How to Run & Preview

To run the project locally, launch a simple web server from the project directory:

### Python 3
```bash
python -m http.server 8080
```

### Node.js
```bash
npx http-server -p 8080
```

Once running, navigate to:
👉 **[http://localhost:8080](http://localhost:8080)**

---

## 🛠️ Technology Stack
- **Structure**: Semantic HTML5 markup.
- **Styling**: Vanilla CSS3 (custom styling variables, CSS Grid, Flexbox, keyframe key animations).
- **Logic**: Vanilla ES6+ JavaScript.
- **Fonts**: Outfit (Geometric headings) & Inter (Clean body/diagnostics).
- **Icons**: FontAwesome 6 (loaded via CDN).
