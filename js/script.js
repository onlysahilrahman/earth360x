// ==============================
// BASIC SCENE SETUP
// ==============================

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.z = 6;

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// ==============================
// CONTROLS (ROTATE + ZOOM)
// ==============================

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableZoom = true;
controls.enablePan = false;
controls.rotateSpeed = 0.6;
controls.zoomSpeed = 0.8;

// ==============================
// TEXTURE LOADER
// ==============================

const textureLoader = new THREE.TextureLoader();

// ==============================
// EARTH
// ==============================

const earthTexture = textureLoader.load("images/earth.jpg");

const earthGeometry = new THREE.SphereGeometry(1.8, 64, 64);
const earthMaterial = new THREE.MeshStandardMaterial({
    map: earthTexture
});

const earth = new THREE.Mesh(earthGeometry, earthMaterial);
scene.add(earth);

// ==============================
// MOON
// ==============================

const moonTexture = textureLoader.load("images/moon.jpg");

const moonGeometry = new THREE.SphereGeometry(0.5, 32, 32);
const moonMaterial = new THREE.MeshStandardMaterial({
    map: moonTexture
});

const moon = new THREE.Mesh(moonGeometry, moonMaterial);
scene.add(moon);

// Moon orbit angle
let moonAngle = 0;

// ==============================
// LIGHTING
// ==============================

const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
sunLight.position.set(5, 3, 5);
scene.add(sunLight);

scene.add(new THREE.AmbientLight(0x404040));

// ==============================
// ANIMATION LOOP
// ==============================

function animate() {
    requestAnimationFrame(animate);

    // Earth rotation
    earth.rotation.y += 0.0008;

    // Moon self rotation
    moon.rotation.y += 0.01;

    // Moon orbit around Earth
    moonAngle += 0.005;
    const orbitRadius = 3.5;

    moon.position.x = Math.cos(moonAngle) * orbitRadius;
    moon.position.z = Math.sin(moonAngle) * orbitRadius;

    renderer.render(scene, camera);
}

animate();

// ==============================
// RESPONSIVE RESIZE
// ==============================

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
