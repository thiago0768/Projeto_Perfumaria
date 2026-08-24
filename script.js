document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. ANIMAÇÃO DO OBJETO 3D (THREE.JS)
  // ==========================================
  const container3d = document.getElementById('canvas3d-container');
  
  if (container3d) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container3d.clientWidth / container3d.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container3d.clientWidth, container3d.clientHeight);
    container3d.appendChild(renderer.domElement);

    const geometry = new THREE.OctahedronGeometry(2.2, 0);
    const material = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true });
    const perfumery3dMesh = new THREE.Mesh(geometry, material);
    
    scene.add(perfumery3dMesh);
    camera.position.z = 5;

    function animate3D() {
      requestAnimationFrame(animate3D);
      perfumery3dMesh.rotation.x += 0.01;
      perfumery3dMesh.rotation.y += 0.015;
      renderer.render(scene, camera);
    }
    
    animate3D();
  }


  // ==========================================
  // 2. SLIDER DE IMAGENS AUTOMÁTICO
  // ==========================================
  const track = document.getElementById('sliderTrack');
  const slides = document.querySelectorAll('.slide');
  
  if (track && slides.length > 0) {
    const totalSlides = slides.length;
    let currentIndex = 0;

    function nextSlide() {
      currentIndex = (currentIndex + 1) % totalSlides;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    setInterval(nextSlide, 3500);
  }


  // ==========================================
  // 3. ALTERNÂNCIA DE TEMA CLARO / ESCURO
  // ==========================================
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');

  if (themeToggleBtn && themeIcon) {
    themeToggleBtn.addEventListener('click', () => {
      if (document.body.classList.contains('dark-theme')) {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
      } else {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
      }
    });
  }

});