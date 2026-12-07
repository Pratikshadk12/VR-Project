(function () {
  "use strict";

  const planets = [
    { name: "Mercury", color: "#a9a5a6", radius: 0.34, orbit: 3.2, speed: 0.19, rotation: 0.34, description: "The smallest planet, racing around the Sun in just 88 Earth days." },
    { name: "Venus", color: "#d89b62", radius: 0.56, orbit: 5.1, speed: 0.135, rotation: -0.15, description: "A bright, cloud-covered world with a thick and scorching atmosphere." },
    { name: "Earth", color: "#4b9bdb", radius: 0.61, orbit: 7.3, speed: 0.105, rotation: 0.42, description: "Our blue home: the only known world with liquid water on its surface and life." },
    { name: "Mars", color: "#cf674a", radius: 0.46, orbit: 9.5, speed: 0.08, rotation: 0.31, description: "The red planet, with dusty landscapes and the tallest volcano in the solar system." },
    { name: "Jupiter", color: "#d5ad86", radius: 1.38, orbit: 12.1, speed: 0.052, rotation: 0.55, description: "A giant of swirling clouds, Jupiter is the largest planet in our solar system." },
    { name: "Saturn", color: "#d4bd8c", radius: 1.08, orbit: 15.4, speed: 0.038, rotation: 0.4, description: "An immense gas giant encircled by spectacular rings of ice and rocky debris.", rings: true }
  ];

  AFRAME.registerComponent("planet-orbit", {
    schema: { radius: { type: "number" }, speed: { type: "number" } },
    init: function () {
      this.angle = Math.random() * Math.PI * 2;
      this.planet = this.el.querySelector(".planet-body");
    },
    tick: function (time, delta) {
      this.angle += this.data.speed * (delta / 1000);
      this.el.object3D.position.set(
        Math.cos(this.angle) * this.data.radius,
        0,
        Math.sin(this.angle) * this.data.radius
      );
      if (this.planet) this.planet.object3D.rotation.y += delta * 0.00012;
    }
  });

  function makeEntity(tag, attributes) {
    const element = document.createElement(tag);
    Object.keys(attributes).forEach(function (name) {
      element.setAttribute(name, attributes[name]);
    });
    return element;
  }

  function addOrbit(parent, radius) {
    const orbit = makeEntity("a-ring", {
      radius: radius + " " + (radius + 0.012),
      rotation: "-90 0 0",
      color: "#6d6695",
      opacity: "0.48",
      "material": "shader: flat; side: double; transparent: true"
    });
    parent.appendChild(orbit);
  }

  function createPlanet(parent, planet) {
    addOrbit(parent, planet.orbit);
    const pivot = makeEntity("a-entity", {
      "planet-orbit": "radius: " + planet.orbit + "; speed: " + planet.speed
    });
    const sphere = makeEntity("a-sphere", {
      class: "planet-body clickable",
      radius: planet.radius,
      color: planet.color,
      position: "0 0 0",
      "material": "roughness: 0.83; metalness: 0.04; emissive: " + planet.color + "; emissiveIntensity: 0.13",
      "data-name": planet.name,
      "data-description": planet.description,
      "data-distance": planet.orbit + " ASTRONOMICAL UNITS (ILLUSTRATIVE)"
    });
    sphere.addEventListener("click", function () {
      showPlanet(planet);
    });
    pivot.appendChild(sphere);

    if (planet.rings) {
      const rings = makeEntity("a-ring", {
        radius: (planet.radius * 1.35) + " " + (planet.radius * 2.15),
        rotation: "-90 0 0",
        color: "#cdbb9a",
        opacity: "0.8",
        "material": "shader: standard; roughness: 0.9; side: double; transparent: true"
      });
      rings.classList.add("clickable");
      rings.addEventListener("click", function () { showPlanet(planet); });
      pivot.appendChild(rings);
    }
    parent.appendChild(pivot);
  }

  function showPlanet(planet) {
    document.getElementById("planet-name").textContent = planet.name;
    document.getElementById("planet-description").textContent = planet.description;
    document.getElementById("planet-distance").textContent = planet.orbit + " AU · ILLUSTRATIVE ORBIT";
  }

  function createSun(parent) {
    const glow = makeEntity("a-sphere", {
      radius: "2.15",
      color: "#ff914d",
      "material": "shader: flat; opacity: 0.1; transparent: true; side: back"
    });
    const sun = makeEntity("a-sphere", {
      radius: "1.45",
      color: "#ffb84d",
      "material": "shader: standard; emissive: #ff8b38; emissiveIntensity: 1.15; roughness: 0.5",
      class: "clickable"
    });
    sun.addEventListener("click", function () {
      document.getElementById("planet-name").textContent = "The Sun";
      document.getElementById("planet-description").textContent = "The star at the center of our solar system, holding its planets in orbit with gravity.";
      document.getElementById("planet-distance").textContent = "CENTER OF THE SOLAR SYSTEM";
    });
    parent.appendChild(glow);
    parent.appendChild(sun);
  }

  function createStars() {
    const field = document.getElementById("star-field");
    let seed = 74621;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }
    for (let i = 0; i < 260; i += 1) {
      const star = makeEntity("a-sphere", {
        position: ((random() - 0.5) * 90).toFixed(2) + " " + ((random() - 0.5) * 48).toFixed(2) + " " + ((random() - 0.5) * 90).toFixed(2),
        radius: (0.012 + random() * 0.028).toFixed(3),
        color: random() > 0.82 ? "#b9a5ff" : "#d9e3ff",
        "material": "shader: flat; opacity: " + (0.42 + random() * 0.55).toFixed(2) + "; transparent: true"
      });
      field.appendChild(star);
    }
  }

  function showMessage(message) {
    document.getElementById("vr-message").textContent = message;
  }

  function setupVR(scene) {
    const button = document.getElementById("enter-vr");
    const xr = navigator.xr;
    if (!xr || !window.isSecureContext) {
      showMessage("VR needs a WebXR-compatible browser and a secure connection (HTTPS or localhost). You can still explore with your mouse or touch.");
      return;
    }

    xr.isSessionSupported("immersive-vr").then(function (supported) {
      if (!supported) {
        showMessage("This browser or device does not support immersive VR. You can still explore the full 3D scene with your mouse or touch.");
        return;
      }
      button.addEventListener("click", function () {
        try {
          Promise.resolve(scene.enterVR()).catch(function () {
            showMessage("VR could not start. Check that your headset is connected and that this site is open in a supported browser over HTTPS.");
          });
        } catch (error) {
          showMessage("VR could not start. Check that your headset is connected and that this site is open in a supported browser over HTTPS.");
        }
      });
      scene.addEventListener("enter-vr", function () { showMessage(""); });
      scene.addEventListener("exit-vr", function () { showMessage(""); });
    }).catch(function () {
      showMessage("We could not check VR support on this device. Try a WebXR-compatible browser over HTTPS, or continue exploring with mouse or touch.");
    });
  }

  function setupControls(scene) {
    const camera = document.getElementById("explorer-camera");
    const rig = document.getElementById("camera-rig");
    document.getElementById("reset-view").addEventListener("click", function () {
      const lookControls = camera.components["look-controls"];
      if (lookControls) {
        lookControls.yawObject.rotation.set(0, 0, 0);
        lookControls.pitchObject.rotation.set(0, 0, 0);
      }
      camera.setAttribute("rotation", "0 0 0");
      rig.setAttribute("position", "0 1.6 21");
      rig.setAttribute("rotation", "0 0 0");
    });
    scene.addEventListener("loaded", function () {
      setupVR(scene);
    }, { once: true });
  }

  const scene = document.getElementById("solar-scene");
  const system = document.getElementById("solar-system");
  createSun(system);
  planets.forEach(function (planet) { createPlanet(system, planet); });
  createStars();
  setupControls(scene);
}());
