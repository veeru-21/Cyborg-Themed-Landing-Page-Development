// Typewriter animation disabled - text displays fully
const heroText = document.querySelector('.hero-text');
if (heroText) {
  // Show the full text immediately without animation
  heroText.style.visibility = 'visible';
}

const revealElements = document.querySelectorAll('.feature-card, .panel-card, .split-copy, .contact-block');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);

revealElements.forEach((el) => observer.observe(el));

// Modal functionality
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const launchForm = document.getElementById('launchForm');
const launchButtons = document.querySelectorAll('a[href="#contact"].btn-primary');
const getInTouchBtn = document.getElementById('getInTouchBtn');

// Open modal when Launch the Experience button is clicked
launchButtons.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

// Open modal when Get in Touch button is clicked
if (getInTouchBtn) {
  getInTouchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
}

// Close modal function
function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
  launchForm.reset();
}

// Close modal when X button is clicked
modalClose.addEventListener('click', closeModal);

// Close modal when clicking outside the modal content
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    closeModal();
  }
});

// Close modal when Get Started is clicked inside any feature modal
document.addEventListener('click', (e) => {
  const modalBtn = e.target.closest('.modal-btn');
  if (modalBtn) {
    closeModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
    closeModal();
  }
});

// Form submission with smooth feedback
launchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const project = document.getElementById('project').value;
  const subscribe = document.getElementById('subscribe').checked;
  
  // Show success feedback (you can replace this with actual form submission)
  console.log('Form submitted:', { name, email, project, subscribe });
  
  // Optional: Show success message or redirect
  alert(`Welcome to Cyborg Nexus, ${name}! We'll be in touch at ${email}.`);
  
  closeModal();
});

// Feature details popup
const featureDetails = {
  'cyborg-design': {
    title: '🤖 Cyborg Design Philosophy',
    description: 'The fusion of art and technology reimagined.',
    details: 'Our cyborg aesthetic merges cutting-edge UI design with futuristic visual elements. Every glowing accent, geometric line, and neon detail is carefully crafted to create an immersive experience that feels both advanced and accessible. The cyborg theme represents innovation, precision, and the seamless integration of human-centered design with powerful technology. It\'s not just a visual style—it\'s a philosophy of creating interfaces that feel alive, responsive, and engineered for the future.'
  },
  'ai-pulse': {
    title: '🤖 AI Pulse',
    description: 'Automation designed for conversion and velocity.',
    details: 'Harness the power of AI-driven automation to streamline your workflows. Our intelligent systems learn user behavior patterns and optimize every interaction for maximum conversions. Real-time analytics guide your users seamlessly through your conversion funnel.'
  },
  'neon-ui': {
    title: '✨ Neon UI',
    description: 'Glowing holographic layouts with pixel-perfect spacing.',
    details: 'Our signature neon aesthetic combines cutting-edge glassmorphism with vibrant neon accents. Every pixel is meticulously crafted to create an immersive, futuristic experience that captivates users and reinforces your brand\'s forward-thinking vision.'
  },
  'responsive': {
    title: '📱 Responsive Matrix',
    description: 'Devices adapt instantly across every screen.',
    details: 'From smartwatches to 4K displays, your interface adapts flawlessly. Our responsive grid system ensures pixel-perfect layouts on any device, providing a consistent and beautiful experience for every user, everywhere.'
  },
  speed: {
    title: '⚡ Speed-optimized',
    description: 'Lightning-fast loading, smooth animations, and frictionless navigation.',
    details: 'Our platform is engineered for maximum performance with optimized code, lazy-loading assets, and hardware-accelerated animations. Every millisecond counts for user experience and conversion rates.'
  },
  secure: {
    title: '🛡️ Secure design',
    description: 'Trusted patterns and polished accessibility for a professional edge.',
    details: 'Built with industry-standard security practices, WCAG compliance, and accessibility features. Your users and their data are protected with enterprise-grade security measures.'
  },
  conversion: {
    title: '📊 Conversion-ready',
    description: 'Clear calls to action, semantic hierarchy, and content crafted for impact.',
    details: 'Every element is strategically placed to guide users toward conversion. Clear CTAs, optimized forms, and proven UX patterns maximize your conversion potential.'
  },
  adaptive: {
    title: '⚙️ Adaptive Design',
    description: 'Seamless layouts across desktop, tablet, and mobile devices',
    details: 'Responsive design that adapts flawlessly to any screen size. From 320px phones to 4K displays, your experience stays perfect everywhere.'
  },
  darkmode: {
    title: '🌙 Dark Mode Excellence',
    description: 'Neon-infused palette optimized for reduced eye strain and maximum impact',
    details: 'Carefully crafted dark theme with neon accents reduces eye strain and creates an immersive visual experience that keeps users engaged longer.'
  },
  micro: {
    title: '✨ Micro-Interactions',
    description: 'Thoughtful animations that guide users and enhance engagement',
    details: 'Every interaction tells a story. From smooth transitions to satisfying feedback, micro-interactions make your interface feel alive and responsive.'
  },
  performance: {
    title: '🚀 Performance First',
    description: 'Lightning-fast load times and smooth 60fps interactions',
    details: 'Optimized rendering, efficient DOM manipulation, and smooth animations ensure every interaction feels buttery smooth at 60fps or higher.'
  }
};

// Handle clickable feature cards, panel cards, and vision items
document.querySelectorAll('.clickable[data-feature]').forEach((item) => {
  item.addEventListener('click', (e) => {
    const featureKey = item.dataset.feature;
    const feature = featureDetails[featureKey];
    
    if (feature) {
      // Update modal content with feature details
      const modalContent = document.querySelector('.modal-content');
      modalContent.innerHTML = `
        <div class="modal-header">
          <h2>${feature.title}</h2>
          <button class="modal-close" id="modalClose" aria-label="Close modal">✕</button>
        </div>
        <div class="modal-body">
          <p class="modal-subtitle">${feature.description}</p>
          <p class="feature-details">${feature.details}</p>
          <a href="#contact" class="btn btn-primary modal-btn" style="width: 100%; text-align: center;">Get Started</a>
        </div>
      `;
      
      // Reattach close handler
      document.getElementById('modalClose').addEventListener('click', closeModal);
      const modalBtn = modalContent.querySelector('.modal-btn');
      if (modalBtn) {
        modalBtn.addEventListener('click', (event) => {
          event.preventDefault();
          closeModal();
          const target = modalBtn.getAttribute('href');
          if (target && target.startsWith('#')) {
            const destination = document.querySelector(target);
            if (destination) {
              destination.scrollIntoView({ behavior: 'smooth' });
            }
            window.location.hash = target;
          }
        });
      }
      
      // Show modal
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  });
});
