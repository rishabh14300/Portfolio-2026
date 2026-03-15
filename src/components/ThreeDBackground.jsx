import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

const ThreeDBackground = () => {
  const containerRef = useRef(null)
  const sceneRef = useRef(null)
  const cameraRef = useRef(null)
  const rendererRef = useRef(null)
  const objectRef = useRef(null)
  const scrollRef = useRef(0)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 3
    cameraRef.current = camera

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true 
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    renderer.shadowMap.enabled = true
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Create rotating cube with gradient-like material
    const geometry = new THREE.IcosahedronGeometry(1, 4)
    const material = new THREE.MeshPhongMaterial({
      color: 0x6366f1,
      emissive: 0x6366f1,
      emissiveIntensity: 0.2,
      wireframe: false,
      shininess: 100
    })
    const cube = new THREE.Mesh(geometry, material)
    cube.castShadow = true
    cube.receiveShadow = true
    scene.add(cube)
    objectRef.current = cube

    // Add second floating shape
    const geometry2 = new THREE.OctahedronGeometry(0.6, 2)
    const material2 = new THREE.MeshPhongMaterial({
      color: 0xec4899,
      emissive: 0xec4899,
      emissiveIntensity: 0.2
    })
    const cube2 = new THREE.Mesh(geometry2, material2)
    cube2.position.set(2, 1, -1)
    cube2.castShadow = true
    scene.add(cube2)

    // Add lights
    const light1 = new THREE.PointLight(0x6366f1, 1.5)
    light1.position.set(5, 5, 5)
    light1.castShadow = true
    scene.add(light1)

    const light2 = new THREE.PointLight(0xec4899, 1)
    light2.position.set(-5, -5, 5)
    scene.add(light2)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3)
    scene.add(ambientLight)

    // Mouse tracking
    let mouseX = 0
    let mouseY = 0

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener('mousemove', onMouseMove)

    // Scroll tracking
    const onScroll = () => {
      scrollRef.current = window.scrollY
    }

    window.addEventListener('scroll', onScroll)

    // Handle window resize
    const onWindowResize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', onWindowResize)

    // Animation loop
    let animationFrameId
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      if (cube) {
        // Rotate based on mouse position
        cube.rotation.x += 0.002 + mouseY * 0.002
        cube.rotation.y += 0.003 + mouseX * 0.002
        
        // Subtle bob animation
        cube.position.y = Math.sin(Date.now() * 0.0005) * 0.3
      }

      if (cube2) {
        // Counter rotation
        cube2.rotation.x -= 0.001
        cube2.rotation.y -= 0.0015
        cube2.rotation.z += 0.001
        
        // Bob animation (opposite timing)
        cube2.position.y = Math.cos(Date.now() * 0.0005) * 0.2
        
        // Move based on scroll
        cube2.position.z = (scrollRef.current / 1000) * 0.5
      }

      renderer.render(scene, camera)
    }

    animate()

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onWindowResize)
      cancelAnimationFrame(animationFrameId)
      
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement)
      }
      
      geometry.dispose()
      material.dispose()
      geometry2.dispose()
      material2.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div 
      ref={containerRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none'
      }}
    />
  )
}

export default ThreeDBackground
