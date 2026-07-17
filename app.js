/**
 * Apex Bionics - Interactive Landing Page Logic
 * Features: Telemetry simulation, dynamic SVG charts, hot-spot specs, dashboard controllers.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- Navigation Scroll Effect ---
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // --- Mobile Menu Toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-active');
    });
  }

  // --- Hotspots Interaction System ---
  const specsData = {
    robotics: {
      'hotspot-cpu': {
        title: "NEUROLINK COGNITIVE CORE",
        desc: "Equipped with dual neuromorphic processors mimicking biological synaptic pathways. Processes spatial navigation grids, visual SLAM, and predictive motor balancing at 2.4 tera-flops with sub-5ms latency."
      },
      'hotspot-joint': {
        title: "HIGH-DENSITY COMPACT ACTUATORS",
        desc: "Custom high-torque brushless motor assemblies integrated with harmonic strain-wave gearing. Delivers up to 320 Nm of peak torque at the hip and knee joints while maintaining zero backlash."
      },
      'hotspot-gyro': {
        title: "CENTRALIZED EQUILIBRIUM GYROS",
        desc: "Skeletal center-of-mass inertial measurement units (IMUs) operating at 2000Hz. Fuses 9-axis accelerometer data with micro-gyroscope readings to manage dynamic bipedal stability."
      },
      'hotspot-hand': {
        title: "BIOMIMETIC TACTILE ARRAY",
        desc: "High-density capacitive sensor matrices covering the finger pads. Detects material texture, slip vectors, object weight, and micro-thermal variations for precision grasping of delicate tools."
      }
    },
    rehab: {
      'hotspot-emg': {
        title: "NEURAL EMG RECEPTOR BAND",
        desc: "Dry-electrode electromyography sensor array that wraps around the user's thigh. Captures micro-volt muscle activation signals, decoding gait intent in 8ms to control assist-drive bionics."
      },
      'hotspot-actuator': {
        title: "ADAPTIVE BIOMIMETIC KNEE JOINT",
        desc: "Brushless knee actuator with an integrated clutch system. Provides high-assistance lift torque during patient push-off and becomes completely free-floating during the leg swing phase."
      },
      'hotspot-chassis': {
        title: "CARBON-TITANIUM REHAB CHASSIS",
        desc: "A rigid aerospace carbon-fiber shell lined with high-strength titanium reinforcements. Telescoping adjustments fit patients from 145cm to 195cm, while keeping the bionic harness under 2.6 kg."
      },
      'hotspot-safety': {
        title: "TRIPLE-REDUNDANT OVERRIDE LOOP",
        desc: "Biomechanical strain gauges monitor active joint load 400 times a second. If joint deflection exceeds normal range of motion, mechanical locks engage and torque is instantly cut."
      }
    }
  };

  function setupHotspots(domain) {
    const hotspots = document.querySelectorAll(`.spec-col-${domain} .hotspot`);
    const titleEl = document.getElementById(`spec-title-${domain}`);
    const bodyEl = document.getElementById(`spec-desc-${domain}`);

    hotspots.forEach(hotspot => {
      hotspot.addEventListener('click', () => {
        // Remove active state from all hotspots in this column
        hotspots.forEach(h => h.classList.remove('active'));
        
        // Add active state to clicked
        hotspot.classList.add('active');

        // Update Text
        const specId = hotspot.id;
        if (specsData[domain] && specsData[domain][specId]) {
          titleEl.style.opacity = 0;
          bodyEl.style.opacity = 0;
          
          setTimeout(() => {
            titleEl.textContent = specsData[domain][specId].title;
            bodyEl.textContent = specsData[domain][specId].desc;
            titleEl.style.opacity = 1;
            bodyEl.style.opacity = 1;
          }, 200);
        }
      });
    });
  }

  setupHotspots('robotics');
  setupHotspots('rehab');

  // --- Dynamic Dashboard telemetry and logging ---
  const tabRoboticsBtn = document.getElementById('tab-robotics');
  const tabRehabBtn = document.getElementById('tab-rehab');
  const dbHeadingTitle = document.getElementById('db-active-title');
  const dbHeadingDesc = document.getElementById('db-active-desc');
  const dbStatusText = document.getElementById('db-connection-status');
  
  // Dashboard Widget elements
  const widgetLeftTitle = document.getElementById('widget-left-title');
  const widgetRightTitle = document.getElementById('widget-right-title');
  
  const metricVal1 = document.getElementById('metric-val-1');
  const metricLabel1 = document.getElementById('metric-label-1');
  const metricFoot1 = document.getElementById('metric-foot-1');
  const metricBar1 = document.getElementById('metric-bar-1');
  
  const metricVal2 = document.getElementById('metric-val-2');
  const metricLabel2 = document.getElementById('metric-label-2');
  const metricFoot2 = document.getElementById('metric-foot-2');
  const metricBar2 = document.getElementById('metric-bar-2');

  const metricVal3 = document.getElementById('metric-val-3');
  const metricLabel3 = document.getElementById('metric-label-3');
  const metricFoot3 = document.getElementById('metric-foot-3');
  const metricBar3 = document.getElementById('metric-bar-3');

  const metricVal4 = document.getElementById('metric-val-4');
  const metricLabel4 = document.getElementById('metric-label-4');
  const metricFoot4 = document.getElementById('metric-foot-4');
  const metricBar4 = document.getElementById('metric-bar-4');

  const nodeLabel1 = document.getElementById('node-l-1');
  const nodeVal1 = document.getElementById('node-v-1');
  const nodeBox1 = document.getElementById('node-b-1');

  const nodeLabel2 = document.getElementById('node-l-2');
  const nodeVal2 = document.getElementById('node-v-2');
  const nodeBox2 = document.getElementById('node-b-2');

  const nodeLabel3 = document.getElementById('node-l-3');
  const nodeVal3 = document.getElementById('node-v-3');
  const nodeBox3 = document.getElementById('node-b-3');

  const nodeLabel4 = document.getElementById('node-l-4');
  const nodeVal4 = document.getElementById('node-v-4');
  const nodeBox4 = document.getElementById('node-b-4');

  // Interactive control items
  const sliderTorque = document.getElementById('db-slider-torque');
  const sliderFreq = document.getElementById('db-slider-freq');
  const toggleAssist = document.getElementById('db-toggle-assist');

  const labelSlider1 = document.getElementById('slider-1-label');
  const valSlider1 = document.getElementById('slider-1-val');

  const labelSlider2 = document.getElementById('slider-2-label');
  const valSlider2 = document.getElementById('slider-2-val');

  const labelToggle = document.getElementById('toggle-override-label');

  const consoleOutput = document.getElementById('console-output');

  let activeDomain = 'robotics';

  // Simulator modifiers
  let torqueLimitScale = 0.70;
  let stabilizerLoopGain = 1.0;
  let liftAssistSetting = 45;
  let emgSensorIntensity = 2.5;

  // Toggle active tabs
  tabRoboticsBtn.addEventListener('click', () => {
    setActiveTab('robotics');
  });

  tabRehabBtn.addEventListener('click', () => {
    setActiveTab('rehab');
  });

  function setActiveTab(domain) {
    if (activeDomain === domain) return;
    activeDomain = domain;

    tabRoboticsBtn.classList.remove('active');
    tabRehabBtn.classList.remove('active');

    // Update style colors
    const chartPath = document.getElementById('telemetry-path');
    const chartFillPath = document.getElementById('telemetry-fill-path');

    if (domain === 'robotics') {
      tabRoboticsBtn.classList.add('active');
      dbHeadingTitle.textContent = "Apex-H1 Humanoid Diagnostics";
      dbHeadingDesc.textContent = "Sub-system sensor arrays, joint thermal telemetry, and spatial stabilization loops.";
      dbStatusText.textContent = "CONNECTED (APEX_H1_ACTIVE)";
      
      widgetLeftTitle.textContent = "APEX-H1 KINETIC POWER PROFILE";
      widgetRightTitle.textContent = "ACTUATOR SYSTEM NODES";

      metricLabel1.textContent = "CORE BATTERY";
      metricFoot1.textContent = "Discharging @ 14.8A";
      metricFoot1.className = "mini-card-footer positive";

      metricLabel2.textContent = "SYSTEM TORQUE";
      metricFoot2.textContent = "Safety Margin: 34%";
      metricFoot2.className = "mini-card-footer neutral";

      metricLabel3.textContent = "STABILIZER RATIO";
      metricFoot3.textContent = "Pitch/Roll Sync: 99.4%";
      metricFoot3.className = "mini-card-footer positive";

      metricLabel4.textContent = "THERMAL LOAD";
      metricFoot4.textContent = "Peak Joint Temp: 42°C";
      metricFoot4.className = "mini-card-footer positive";

      nodeLabel1.textContent = "GYRO";
      nodeLabel2.textContent = "CORE";
      nodeLabel3.textContent = "ANTERIOR";
      nodeLabel4.textContent = "OPTICS";

      // Configure control items for Robotics
      labelSlider1.textContent = "System Torque Scale";
      sliderTorque.min = "10";
      sliderTorque.max = "100";
      sliderTorque.value = Math.round(torqueLimitScale * 100);
      
      labelSlider2.textContent = "Stabilizer Loop Gain";
      sliderFreq.min = "1";
      sliderFreq.max = "20";
      sliderFreq.value = Math.round(stabilizerLoopGain * 10);

      labelToggle.textContent = "Hydraulic Assist Override";
      toggleAssist.checked = true;

      chartPath.className.baseVal = "chart-line-robotics";
      chartFillPath.className.baseVal = "chart-area-robotics";
      chartPath.style.filter = "url(#glow-robotics)";
    } else {
      tabRehabBtn.classList.add('active');
      dbHeadingTitle.textContent = "Apex-R1 Rehabilitation Suite";
      dbHeadingDesc.textContent = "Active muscle EMG response, patient step synchronization, and therapeutic load feedback.";
      dbStatusText.textContent = "MONITORING (APEX_R1_ACTIVE)";

      widgetLeftTitle.textContent = "EMG BIO-FEEDBACK AMPLITUDE";
      widgetRightTitle.textContent = "PATIENT INTERFACE CHANNELS";

      metricLabel1.textContent = "EMG GAIN";
      metricFoot1.textContent = "Electrode Impedance: 4.2kΩ";
      metricFoot1.className = "mini-card-footer positive";

      metricLabel2.textContent = "GAIT COMPLIANCE";
      metricFoot2.textContent = "Target gait match: 91%";
      metricFoot2.className = "mini-card-footer positive";

      metricLabel3.textContent = "BIONIC LIFT HELP";
      metricFoot3.textContent = "Knee assist: 45 Nm max";
      metricFoot3.className = "mini-card-footer neutral";

      metricLabel4.textContent = "HEART RATE";
      metricFoot4.textContent = "Resting rate target";
      metricFoot4.className = "mini-card-footer positive";

      nodeLabel1.textContent = "EMG 1";
      nodeLabel2.textContent = "KNEE";
      nodeLabel3.textContent = "ANKLE";
      nodeLabel4.textContent = "NEURAL";

      // Configure control items for Rehab
      labelSlider1.textContent = "Bionic Lift Assist";
      sliderTorque.min = "10";
      sliderTorque.max = "80";
      sliderTorque.value = liftAssistSetting;
      
      labelSlider2.textContent = "EMG Sensor Intensity";
      sliderFreq.min = "5";
      sliderFreq.max = "50";
      sliderFreq.value = Math.round(emgSensorIntensity * 10);

      labelToggle.textContent = "Active Gait Sync Control";
      toggleAssist.checked = true;

      chartPath.className.baseVal = "chart-line-rehab";
      chartFillPath.className.baseVal = "chart-area-rehab";
      chartPath.style.filter = "url(#glow-rehab)";
    }

    updateControlLabels();
    addConsoleLine('SYSTEM', `Switched workspace mode to ${domain.toUpperCase()}`, 'sys');
    updateDashboardValues();
  }

  // Handle Control Events
  function updateControlLabels() {
    if (activeDomain === 'robotics') {
      valSlider1.textContent = `${sliderTorque.value}%`;
      valSlider2.textContent = `${(sliderFreq.value / 10).toFixed(1)}x`;
    } else {
      valSlider1.textContent = `${sliderTorque.value} Nm`;
      valSlider2.textContent = `${(sliderFreq.value / 10).toFixed(1)}x`;
    }
  }

  sliderTorque.addEventListener('input', () => {
    updateControlLabels();
    if (activeDomain === 'robotics') {
      torqueLimitScale = sliderTorque.value / 100;
    } else {
      liftAssistSetting = parseInt(sliderTorque.value);
    }
  });

  sliderTorque.addEventListener('change', () => {
    if (activeDomain === 'robotics') {
      addConsoleLine('SYSTEM', `Maximum joint torque limit scaled to ${sliderTorque.value}%.`, 'sys');
    } else {
      addConsoleLine('REHAB', `Active rehabilitation assistance calibrated to ${sliderTorque.value} Nm.`, 'reh');
    }
  });

  sliderFreq.addEventListener('input', () => {
    updateControlLabels();
    if (activeDomain === 'robotics') {
      stabilizerLoopGain = sliderFreq.value / 10;
    } else {
      emgSensorIntensity = sliderFreq.value / 10;
    }
  });

  sliderFreq.addEventListener('change', () => {
    if (activeDomain === 'robotics') {
      addConsoleLine('SYSTEM', `Stabilizer loop gain coefficient adjusted to ${(sliderFreq.value / 10).toFixed(1)}x.`, 'sys');
    } else {
      addConsoleLine('REHAB', `EMG bio-signal gain amplification adjusted to ${(sliderFreq.value / 10).toFixed(1)}x.`, 'reh');
    }
  });

  toggleAssist.addEventListener('change', () => {
    if (activeDomain === 'robotics') {
      const state = toggleAssist.checked ? 'ENGAGED' : 'WARNING: BYPASSED';
      addConsoleLine('SAFETY', `Hydraulic override pressure loop ${state}.`, toggleAssist.checked ? 'sys' : 'rob');
    } else {
      const state = toggleAssist.checked ? 'SYNCHRONIZED' : 'SUSPENDED';
      addConsoleLine('SAFETY', `Bionic joint-gait compliance synchronization ${state}.`, toggleAssist.checked ? 'sys' : 'reh');
    }
  });

  // --- Real-time Simulated Telemetry Loop ---
  let chartData = Array(20).fill(100);
  
  function generateChartPath(data) {
    const width = 800;
    const height = 200;
    const maxVal = Math.max(...data, 180);
    const minVal = Math.min(...data, 0);
    const valRange = maxVal - minVal;
    
    let path = `M 0 ${height - ((data[0] - minVal) / valRange) * (height - 30) - 15}`;
    for (let i = 1; i < data.length; i++) {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((data[i] - minVal) / valRange) * (height - 30) - 15;
      path += ` L ${x} ${y}`;
    }
    
    return path;
  }

  function generateFillPath(linePath) {
    return `${linePath} L 800 200 L 0 200 Z`;
  }

  function updateDashboardValues() {
    if (activeDomain === 'robotics') {
      // Robotics values (adjusted by sliders)
      const batt = (88.4 + Math.random() * 0.4);
      const torque = Math.round((142 + Math.floor(Math.random() * 8)) * torqueLimitScale);
      const stab = (98.4 + Math.random() * 0.005 * 100 * stabilizerLoopGain);
      const temp = (38.5 + Math.random() * 1.2);

      metricVal1.textContent = `${batt.toFixed(1)}%`;
      metricVal2.textContent = `${torque} Nm`;
      metricVal3.textContent = `${stab.toFixed(2)}%`;
      metricVal4.textContent = `${temp.toFixed(1)}°C`;

      // Update progress bars
      metricBar1.style.width = `${batt}%`;
      metricBar2.style.width = `${(torque / 220) * 100}%`;
      metricBar3.style.width = `${Math.min(100, stab)}%`;
      metricBar4.style.width = `${(temp / 60) * 100}%`;

      // Node boxes
      nodeVal1.textContent = Math.random() > 0.1 ? "OK" : "CALIB";
      nodeVal2.textContent = "READY";
      nodeVal3.textContent = "OK";
      nodeVal4.textContent = Math.random() > 0.05 ? "ONLINE" : "SYS_LNK";

      setNodeBoxActive(nodeBox1, nodeVal1.textContent === "OK");
      setNodeBoxActive(nodeBox2, true);
      setNodeBoxActive(nodeBox3, true);
      setNodeBoxActive(nodeBox4, nodeVal4.textContent === "ONLINE");

      // Push telemetry point
      chartData.shift();
      chartData.push(torque);
    } else {
      // Rehab values (adjusted by sliders)
      const emg = Math.round((76 + Math.floor(Math.random() * 15)) * (emgSensorIntensity / 2.5));
      const gait = (89.2 + Math.random() * 1.5);
      const lift = Math.round(liftAssistSetting + (Math.random() * 4 - 2));
      const hr = (82 + Math.floor(Math.random() * 5));

      metricVal1.textContent = `${emg} μV`;
      metricVal2.textContent = `${gait.toFixed(1)}%`;
      metricVal3.textContent = `${lift} Nm`;
      metricVal4.textContent = `${hr} BPM`;

      // Update progress bars
      metricBar1.style.width = `${(emg / 180) * 100}%`;
      metricBar2.style.width = `${gait}%`;
      metricBar3.style.width = `${(lift / 100) * 100}%`;
      metricBar4.style.width = `${(hr / 140) * 100}%`;

      // Node boxes
      nodeVal1.textContent = Math.random() > 0.08 ? "SYNC" : "NOISE";
      nodeVal2.textContent = "ENGAGED";
      nodeVal3.textContent = "READY";
      nodeVal4.textContent = Math.random() > 0.15 ? "SYS_OK" : "REST";

      setNodeBoxActive(nodeBox1, nodeVal1.textContent === "SYNC");
      setNodeBoxActive(nodeBox2, true);
      setNodeBoxActive(nodeBox3, true);
      setNodeBoxActive(nodeBox4, nodeVal4.textContent === "SYS_OK");

      // Push telemetry point
      chartData.shift();
      chartData.push(emg);
    }

    // Redraw SVG Chart paths
    const chartPath = document.getElementById('telemetry-path');
    const chartFillPath = document.getElementById('telemetry-fill-path');
    const linePath = generateChartPath(chartData);
    
    chartPath.setAttribute('d', linePath);
    chartFillPath.setAttribute('d', generateFillPath(linePath));
  }

  function setNodeBoxActive(el, active) {
    const dot = el.querySelector('.node-status span');
    if (active) {
      el.classList.add('active');
      dot.className = "node-active-dot";
    } else {
      el.classList.remove('active');
      dot.className = "node-inactive-dot";
    }
  }

  function addConsoleLine(tag, message, colorClass) {
    const timestamp = new Date().toLocaleTimeString();
    const line = document.createElement('div');
    line.className = 'console-line';
    line.innerHTML = `
      <span class="console-timestamp">[${timestamp}]</span>
      <span class="console-tag tag-${colorClass}">${tag.padEnd(8)}:</span>
      <span class="console-msg">${message}</span>
    `;
    
    consoleOutput.appendChild(line);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;

    // Limit log size
    while (consoleOutput.children.length > 25) {
      consoleOutput.removeChild(consoleOutput.firstChild);
    }
  }

  // Initial values setup
  updateControlLabels();
  updateDashboardValues();

  // Fast interval for chart and telemetry metrics
  setInterval(updateDashboardValues, 1000);

  // Slow interval for adding log outputs
  const roboticsLogs = [
    "MOTOR_ANKLE_L: Torque rating validated at 128 Nm.",
    "CORE_STABILIZER: Adaptive pitch correction synchronized.",
    "SLSLAM_MESH: Built environment mesh mapping successfully updated.",
    "BATT_CHARGE: Balance cell voltage charging index normal.",
    "HYBRID_TORQUE: Knee actuators reported transient power at 180W.",
    "OPTICS_FEED: Depth vision focal depth locked at 2.4 meters."
  ];

  const rehabLogs = [
    "NEURAL_EMG_1: Raw muscle potential gain stabilized at 82μV.",
    "GATING_KNEE: Assistance torque aligned with flexion intent.",
    "ANKLE_LOCK: Swing phase transition lock release synchronized.",
    "PATIENT_HEART: Heart rate load indicator optimal (84 BPM).",
    "REHAB_THERAPY: Continuous training data logged to cloud database.",
    "SAFETY_MONITOR: Mechanical overload margin verified (0% override)."
  ];

  setInterval(() => {
    if (activeDomain === 'robotics') {
      const msg = roboticsLogs[Math.floor(Math.random() * roboticsLogs.length)];
      addConsoleLine('ROBOTICS', msg, 'rob');
    } else {
      const msg = rehabLogs[Math.floor(Math.random() * rehabLogs.length)];
      addConsoleLine('REHAB', msg, 'reh');
    }
  }, 4000);

  // Initial welcome logs
  setTimeout(() => addConsoleLine('SYSTEM', 'Apex Bionic Core OS loaded.', 'sys'), 200);
  setTimeout(() => addConsoleLine('ROBOTICS', 'Apex-H1 bipedal link synchronized over local bus.', 'rob'), 800);
  setTimeout(() => addConsoleLine('REHAB', 'Apex-R1 sensor array calibration complete.', 'reh'), 1400);
});
