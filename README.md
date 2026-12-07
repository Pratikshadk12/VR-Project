# VR Space Explorer – Interactive 3D Solar System

Explore a solar-system-inspired 3D scene right in your browser. Look around with a mouse or touch screen, select planets for quick facts, or enter immersive VR on a compatible WebXR device.

## Problem statement

Space can feel distant and abstract when it is only shown in a book or on a flat screen. This beginner-friendly browser experience offers an approachable, interactive way to see a solar-system-inspired environment and learn a little about its planets.

## Objectives

- Create an engaging virtual space scene that runs without a backend or build tools.
- Demonstrate browser-based 3D and optional WebXR immersion.
- Make exploration work for desktop, mobile, and compatible VR devices.
- Keep the implementation and project structure easy to understand and extend.

## Features

- A glowing Sun, six animated planets, individual orbital speeds, and Saturn's rings.
- A star field and visible orbit paths, built from real 3D objects rather than screenshots.
- Mouse, keyboard, and touch-based scene navigation.
- Clickable planets with names and short descriptions.
- Reset-view, back-to-home, and Enter VR controls.
- Responsive landing page with project overview and VR instructions.
- Helpful messaging when immersive VR is not available.

## Technologies used

- HTML5 and CSS3
- JavaScript (no framework or build step)
- A-Frame 1.6.0 and its Three.js rendering layer
- WebXR for supported browsers and headsets

## Folder structure

```text
VR-Space-Explorer/
├── index.html
├── vr.html
├── css/
│   └── style.css
├── js/
│   └── vr.js
├── assets/
│   └── README.md
├── README.md
└── .gitignore
```

## Run locally

1. Download or clone this project and open the project folder in VS Code.
2. Install the **Live Server** extension if it is not already installed.
3. In VS Code, right-click `index.html` and choose **Open with Live Server**.
4. Select **Start exploring** to open the 3D scene.

The project loads A-Frame and web fonts from CDNs, so an internet connection is needed. There is no npm install, backend, or build step. You can also serve the folder with another local static web server.

## Explore the virtual environment

- Drag with the mouse to look around. On mobile, drag the scene or move your device where supported.
- Use **W**, **A**, **S**, and **D** to move on desktop.
- Point the center cursor at a planet and click/tap it to read its information.
- Choose **Reset view** to return to the starting position.
- Choose **Enter VR** on a WebXR-compatible browser, headset, and secure origin. `localhost` and HTTPS are secure origins; immersive VR may not work from a plain `file://` URL.
- Choose **Back to home** to return to the project overview.

## Screenshots

Screenshots can be added here after running the project, for example:

```text
![Home page](assets/home-page.png)
![Interactive solar system](assets/solar-system.png)
```

## About Virtual Reality

Virtual Reality (VR) is an interactive, computer-generated environment that gives the viewer a sense of being somewhere else. A headset shows a separate view to each eye and tracks head movement to make the scene respond as the user looks around. VR can support immersive learning and simulation in education, gaming, healthcare training, and space exploration.

## Future enhancements

- Add additional planets, moons, and more detailed educational facts.
- Offer accessibility options such as narration and larger interface text.
- Add optional licensed planetary textures and ambient audio.
- Include guided tours and additional controls for orbit speed and scale.

## Author

**Pratiksha D Korishettar**
