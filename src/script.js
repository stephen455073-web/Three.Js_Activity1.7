import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

// Canvas
const canvas = document.querySelector('.webgl')

// Scene 
const scene = new THREE.Scene()
scene.background = new THREE.Color(0x101820)

// CylinderGeometry
// Parameters:
const geometry = new THREE.CylinderGeometry(0.5, 0.5, 1.5, 16, 8)
const material = new THREE.MeshStandardMaterial({
  color: 0x00bcd4,
  roughness: 0.4,
  metalness: 0.3,
  wireframe: false // set to true to visualize triangles
})
const cylinder = new THREE.Mesh(geometry, material)
scene.add(cylinder)

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
directionalLight.position.set(2, 2, 2)
scene.add(directionalLight)

// Camera 
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight
}

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.set(2, 2, 3)
scene.add(camera)

// Controls 
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

// Renderer
const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

// Handle Resize 
window.addEventListener('resize', () => {
  sizes.width = window.innerWidth
  sizes.height = window.innerHeight

  camera.aspect = sizes.width / sizes.height
  camera.updateProjectionMatrix()

  renderer.setSize(sizes.width, sizes.height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

// === Handle Fullscreen ===
window.addEventListener('dblclick', () => {
  const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement

  if (!fullscreenElement) {
    if (canvas.requestFullscreen) canvas.requestFullscreen()
    else if (canvas.webkitRequestFullscreen) canvas.webkitRequestFullscreen()
  } else {
    if (document.exitFullscreen) document.exitFullscreen()
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen()
  }
})

const customGeometry = new THREE.BufferGeometry()
const positionsArray = new Float32Array([
  0, 0, 0, // vertex 1
  1, 0, 0, // vertex 2
  0, 1, 0  // vertex 3
])
const positionsAttribute = new THREE.BufferAttribute(positionsArray, 3)
customGeometry.setAttribute('position', positionsAttribute)

const customMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true })
const customTriangle = new THREE.Mesh(customGeometry, customMaterial)
customTriangle.position.set(-2, 0, 0)
scene.add(customTriangle)

// Animation Loop
const clock = new THREE.Clock()

function tick() {
  const elapsedTime = clock.getElapsedTime()

  // Rotate cylinder
  cylinder.rotation.y = elapsedTime * 0.5
  cylinder.rotation.x = Math.sin(elapsedTime * 0.2) * 0.3

  controls.update()
  renderer.render(scene, camera)
  window.requestAnimationFrame(tick)
}

tick()
