import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Disable animations on mobile devices for better performance
const isMobile = () => window.innerWidth < 768;

// Header Animation - Fade in on load
export const animateHeader = () => {
  if (isMobile()) return; // Skip on mobile

  gsap.from('.header-container', {
    duration: 0.6,
    opacity: 0,
    y: -20,
    ease: 'power1.out'
  });

  // Nav items stagger animation
  gsap.from('.nav-item', {
    duration: 0.5,
    opacity: 0,
    x: 15,
    stagger: 0.05,
    delay: 0.2,
    ease: 'power1.out'
  });
};

// Hero Section Animation
export const animateHero = () => {
  const tl = gsap.timeline();

  // Hero title
  tl.from('.hero-title', {
    duration: 0.7,
    opacity: 0,
    y: 30,
    ease: 'power2.out'
  }, 0);

  // Hero subtitle
  tl.from('.hero-subtitle', {
    duration: 0.7,
    opacity: 0,
    y: 30,
    ease: 'power2.out'
  }, 0.15);

  // Hero description
  tl.from('.hero-description', {
    duration: 0.7,
    opacity: 0,
    y: 30,
    ease: 'power2.out'
  }, 0.3);

  // Hero buttons
  tl.from('.hero-button', {
    duration: 0.5,
    opacity: 0,
    y: 20,
    stagger: 0.1,
    ease: 'power1.out'
  }, 0.45);
};

// About Section Animation - Optimized
export const animateAbout = () => {
  if (isMobile()) return; // Skip on mobile

  // Blob animation - continuous, lightweight
  gsap.fromTo('.blob', 
    { borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' },
    {
      duration: 6,
      borderRadius: '70% 30% 30% 70% / 70% 70% 30% 30%',
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    }
  );

  // About visual fade in
  gsap.from('.about-visual', {
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    duration: 0.6,
    opacity: 0,
    scale: 0.9,
    ease: 'power1.out'
  });

  // About title
  gsap.from('.about-title', {
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    duration: 0.6,
    opacity: 0,
    y: 30,
    ease: 'power1.out'
  });

  // About description
  gsap.from('.about-description', {
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    duration: 0.6,
    opacity: 0,
    y: 30,
    delay: 0.1,
    ease: 'power1.out'
  });

  // Highlight items
  gsap.from('.highlight-item', {
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top 70%',
      toggleActions: 'play none none none'
    },
    duration: 0.5,
    opacity: 0,
    y: 20,
    stagger: 0.08,
    ease: 'power1.out'
  });
};

// Skills Section Animation - Optimized
export const animateSkills = () => {
  if (isMobile()) return; // Skip on mobile

  // Skills title
  gsap.from('.skills-title', {
    scrollTrigger: {
      trigger: '.skills-section',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    duration: 0.6,
    opacity: 0,
    y: 30,
    ease: 'power1.out'
  });

  // Skill items - reduced stagger
  gsap.from('.skill-item', {
    scrollTrigger: {
      trigger: '.skills-grid',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    duration: 0.5,
    opacity: 0,
    scale: 0.9,
    y: 20,
    stagger: 0.03,
    delay: 0.1,
    ease: 'power1.out'
  });

  // Skill categories - reduced stagger
  gsap.from('.skill-category', {
    scrollTrigger: {
      trigger: '.skills-categories',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    duration: 0.5,
    opacity: 0,
    x: -20,
    stagger: 0.08,
    delay: 0.2,
    ease: 'power1.out'
  });
};

// Projects Section Animation - Optimized
export const animateProjects = () => {
  if (isMobile()) return; // Skip on mobile

  // Projects title
  gsap.from('.projects-title', {
    scrollTrigger: {
      trigger: '.projects-section',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    duration: 0.6,
    opacity: 0,
    y: 30,
    ease: 'power1.out'
  });

  // Progress bar fill animation
  gsap.from('.progress-bar-fill', {
    scrollTrigger: {
      trigger: '.progress-wrapper',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    duration: 1,
    width: '0%',
    ease: 'power1.inOut'
  });
};

// Footer Animation - Optimized
export const animateFooter = () => {
  if (isMobile()) return; // Skip on mobile

  // Footer brand
  gsap.from('.footer-brand', {
    scrollTrigger: {
      trigger: '.footer-section',
      start: 'top 90%',
      toggleActions: 'play none none none'
    },
    duration: 0.5,
    opacity: 0,
    x: -20,
    ease: 'power1.out'
  });

  // Footer credit
  gsap.from('.footer-credit', {
    scrollTrigger: {
      trigger: '.footer-section',
      start: 'top 90%',
      toggleActions: 'play none none none'
    },
    duration: 0.5,
    opacity: 0,
    y: 20,
    delay: 0.05,
    ease: 'power1.out'
  });

  // Social links
  gsap.from('.social-link', {
    scrollTrigger: {
      trigger: '.footer-section',
      start: 'top 90%',
      toggleActions: 'play none none none'
    },
    duration: 0.5,
    opacity: 0,
    x: 20,
    stagger: 0.08,
    delay: 0.1,
    ease: 'power1.out'
  });
};

// Optimize ScrollTrigger for better performance
export const optimizeScrollTrigger = () => {
  ScrollTrigger.config({ 
    autoRefreshEvents: 'visibilitychange',
    ignoreMobileResize: true
  });
};

// Initialize all animations
export const initializeAnimations = () => {
  // Optimize first
  optimizeScrollTrigger();

  // Then animate
  animateHeader();
  animateHero();
  animateAbout();
  animateSkills();
  animateProjects();
  animateFooter();

  // Refresh ScrollTrigger after all animations are set
  ScrollTrigger.refresh();
};

// Kill animations on cleanup (if needed)
export const killAnimations = () => {
  gsap.killTweensOf('*');
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
};
