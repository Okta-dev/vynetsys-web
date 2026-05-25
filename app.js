// Vynetsys Interactive Frontend Script

// Global configuration object (environment fallback)
let ENV = {
  VITE_WHATSAPP_PHONE: '5492644986766'
};

// Asynchronously load variables from .env file
async function loadEnv() {
  try {
    const response = await fetch('.env');
    if (response.ok) {
      const text = await response.text();
      const lines = text.split('\n');
      lines.forEach(line => {
        // Ignore empty lines or comments
        if (!line.trim() || line.trim().startsWith('#')) return;
        const parts = line.split('=');
        if (parts.length >= 2) {
          const key = parts[0].trim();
          const value = parts.slice(1).join('=').trim();
          ENV[key] = value;
        }
      });
    }
  } catch (error) {
    // Falls back to defaults if CORS or file protocol blocks the fetch
  }
}

// Update WhatsApp DOM anchor links
function updateWhatsAppLinks() {
  const phone = ENV.VITE_WHATSAPP_PHONE;
  
  const whatsappFloat = document.getElementById('whatsapp-float');
  if (whatsappFloat) {
    whatsappFloat.href = `https://wa.me/${phone}?text=Hola%20Vynetsys,%20me%20gustar%C3%ADa%20agendar%20un%20diagn%C3%B3stico%20estrat%C3%A9gico%20de%20software.`;
  }
  
  const btnWhatsappDirect = document.getElementById('btn-whatsapp-direct');
  if (btnWhatsappDirect) {
    btnWhatsappDirect.href = `https://wa.me/${phone}?text=Hola%20Vynetsys,%20me%20gustar%C3%ADa%20agendar%20un%20diagn%C3%B3stico%20estrat%C3%A9gico%20para%20mi%20empresa.`;
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  // Load variables and update links
  await loadEnv();
  updateWhatsAppLinks();

  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      // Simple toggle animation / rotation on icon could go here
      const svg = menuBtn.querySelector('svg');
      if (svg) {
        svg.classList.toggle('rotate-90');
      }
    });

    // Close mobile menu when a link is clicked
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const svg = menuBtn.querySelector('svg');
        if (svg) svg.classList.remove('rotate-90');
      });
    });
  }

  // 2. Navbar Scroll Effect & Reading Progress Bar
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scroll-progress');
  const handleScroll = () => {
    // Scroll progress calculations
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = `${scrolled}%`;
    }

    if (window.scrollY > 50) {
      navbar.classList.add('glass-nav', 'py-4');
      navbar.classList.remove('bg-transparent', 'py-6');
    } else {
      navbar.classList.remove('glass-nav', 'py-4');
      navbar.classList.add('bg-transparent', 'py-6');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once initially

  // 3. Service Cards Hover Glow Effect (Mouse Move Event)
  const cards = document.querySelectorAll('.glow-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // 4. Canvas Particle Network (El Nodo del Sol Naciente)
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;

    // Track mouse position
    let mouse = {
      x: null,
      y: null,
      radius: 180 // Interaction radius
    };

    // Resize canvas dynamically
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      initParticles();
    };

    // Listen to mouse movement over the hero container
    const heroSection = document.getElementById('hero-section');
    if (heroSection) {
      heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      });

      heroSection.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
      });
    }

    // Particle Class
    class Particle {
      constructor(x, y, vx, vy, size, color) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.size = size;
        this.color = color;
        this.alpha = Math.random() * 0.5 + 0.2; // Start with random alpha
        this.alphaChange = Math.random() * 0.01 + 0.005;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
      }

      update() {
        // Move particle
        this.x += this.vx;
        this.y += this.vy;

        // Bounce on boundaries
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

        // Soft twinkle animation
        this.alpha += this.alphaChange;
        if (this.alpha > 0.8 || this.alpha < 0.1) {
          this.alphaChange = -this.alphaChange;
        }
      }
    }

    // Initialize Particle Array
    const initParticles = () => {
      particles = [];
      const particleDensity = window.innerWidth < 768 ? 40 : 80;
      
      // We want some particles to represent the node network
      for (let i = 0; i < particleDensity; i++) {
        const size = Math.random() * 2 + 1; // size between 1 and 3px
        const x = Math.random() * canvas.width;
        // Concentrate slightly more particles towards the bottom center (horizon/rising sun feel)
        const y = Math.random() * canvas.height;
        const vx = (Math.random() - 0.5) * 0.3; // Very slow drift
        const vy = (Math.random() - 0.5) * 0.3;

        // Colors: Oro Solar (#FFB300) or Naranja Horizonte (#FF6600) or pure white
        const colorRand = Math.random();
        let color = '#FFFFFF';
        if (colorRand < 0.35) {
          color = '#FFB300'; // Oro Solar
        } else if (colorRand < 0.7) {
          color = '#FF6600'; // Naranja Horizonte
        }

        particles.push(new Particle(x, y, vx, vy, size, color));
      }
    };

    // Draw lines connecting nearby particles
    const connectParticles = () => {
      const maxDistance = window.innerWidth < 768 ? 90 : 135;
      
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            // Draw connection line
            const alpha = (1 - dist / maxDistance) * 0.12;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            
            // Core logic: Line color inherits gradient properties based on positions
            const grad = ctx.createLinearGradient(particles[a].x, particles[a].y, particles[b].x, particles[b].y);
            grad.addColorStop(0, particles[a].color);
            grad.addColorStop(1, particles[b].color);
            
            ctx.strokeStyle = grad;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 0.8;
            ctx.stroke();
            ctx.restore();
          }
        }

        // Draw connections to Mouse
        if (mouse.x !== null && mouse.y !== null) {
          const dx = particles[a].x - mouse.x;
          const dy = particles[a].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const alpha = (1 - dist / mouse.radius) * 0.25;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(mouse.x, mouse.y);
            
            // Faint network line to cursor
            ctx.strokeStyle = '#FFB300'; // Light Oro Solar glow to cursor
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.restore();
          }
        }
      }
    };

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Render bottom horizon curve glow in canvas as well for soft layer integration
      const gradBg = ctx.createRadialGradient(
        canvas.width / 2, canvas.height * 1.0, 50,
        canvas.width / 2, canvas.height * 1.0, canvas.height * 0.8
      );
      gradBg.addColorStop(0, 'rgba(255, 102, 0, 0.08)'); // Very faint naranja center
      gradBg.addColorStop(0.5, 'rgba(255, 179, 0, 0.03)'); // Faint gold middle
      gradBg.addColorStop(1, 'rgba(8, 28, 48, 0)');
      
      ctx.fillStyle = gradBg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      connectParticles();
      animationFrameId = requestAnimationFrame(animate);
    };

    // Setup and bind events
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animate();
  }

  // 5. Contact Form Submit to WhatsApp
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const project = document.getElementById('project').value;
      
      const messageText = `Hola Vynetsys, mi nombre es ${name}. Mi email corporativo es ${email}. Detalles de mi proyecto/necesidad: ${project}`;
      
      // WhatsApp API Url loaded from ENV configuration
      const phone = ENV.VITE_WHATSAPP_PHONE || '5492644986766';
      const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(messageText)}`;
      
      // Open in new window
      window.open(whatsappUrl, '_blank');
    });
  }

  // 6. Project Carousels Logic
  const carousels = document.querySelectorAll('[id^="carousel-"]');
  carousels.forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextBtn = carousel.querySelector('.carousel-next');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const dots = Array.from(carousel.querySelectorAll('.carousel-dot'));
    
    let currentIndex = 0;
    
    const updateCarousel = (index) => {
      if (index < 0) index = slides.length - 1;
      if (index >= slides.length) index = 0;
      
      currentIndex = index;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      
      // Update dots indicators active classes
      dots.forEach((dot, i) => {
        if (i === currentIndex) {
          dot.classList.add('bg-oro', 'w-3');
          dot.classList.remove('bg-titanio/40', 'w-1.5');
        } else {
          dot.classList.remove('bg-oro', 'w-3');
          dot.classList.add('bg-titanio/40', 'w-1.5');
        }
      });
    };

    // Initialize dots state
    updateCarousel(0);

    // Event listeners
    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card mousemove variables trigger
        updateCarousel(currentIndex + 1);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        updateCarousel(currentIndex - 1);
      });
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        updateCarousel(idx);
      });
    });
  });
});
