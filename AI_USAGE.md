# Apex Bionics - AI Usage & Deliverables Report

This document outlines the specific utilization of Artificial Intelligence (AI) in the design, development, and generation of assets for the **Apex Bionics Landing Page** project.

---

## 🤖 AI Usage Breakdown

### 1. Conceptual Design & Layout Architecture
- **Role**: AI was used to plan and structure the layout to ensure a strict **equal-weight** visual presentation of both domains (Humanoid Robotics & Rehabilitation Devices).
- **Execution**: Designed the dynamic 50/50 split-screen hero section and a unified diagnostic dashboard interface that handles both divisions equally through selectable navigation tabs.

### 2. High-Fidelity Asset Generation
- **Role**: AI image generation models were used to render original, premium graphics.
- **Assets Created**:
  1. `assets/humanoid_robot.png` - A sleek bipedal robot torso render with white carbon fiber casing and cobalt blue joint lights.
  2. `assets/rehab_exoskeleton.png` - An advanced physical therapy leg brace exoskeleton render showing linear actuators and carbon framework.
- **Tool Details**: Generated via bionic studio-light prompts on a clean white background to fit the light-theme UI.

### 3. Frontend Codebases Generation
- **Role**: AI coding assistance was utilized to write clean, vanilla mechatronics code.
- **Languages**: HTML5 (Semantic Structure), CSS3 (Flexbox, CSS Grids, custom variables, and keyframe animations), and JavaScript (ES6+).
- **Key Modules Generated**:
  - **Interactive Calibration controls**: Slide widgets for Torque Limits and telemetry sampling rates that dynamically modify the data variables calculated by the simulator.
  - **Dynamic Progress Indicators**: Visual fill bars inside widgets that update width percentages based on active variables.
  - **Glow SVG telemetry curves**: SVGs styled with CSS drop-shadow filters matching the division themes.
  - **Integrated log logger**: Terminal widget styled with OS headers (bash prompt, closed dots) and tag highlighting.

---

## 📦 Deliverables Package

The following files constitute the complete project:
1. `index.html` - Core responsive layout and semantic markup.
2. `style.css` - Custom light-mode variables, layout coordinates, transitions, and media queries.
3. `app.js` - Telemetry loop simulators and UI interactions.
4. `assets/humanoid_robot.png` - Render asset (Robotics).
5. `assets/rehab_exoskeleton.png` - Render asset (Rehabilitation).
6. `AI_USAGE.md` - (This file) AI attribution and setup specifications.
