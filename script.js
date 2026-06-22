// nav scroll state
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  // scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // cart
  let cartCount = 0;
  function addToCart(btn){
    cartCount++;
    document.querySelector('.cart-count').textContent = cartCount;
    const original = btn.textContent;
    btn.textContent = 'ADDED ✓';
    setTimeout(() => btn.textContent = original, 1200);
  }
  function subscribe(btn){
    const original = btn.textContent;
    btn.textContent = 'Subscribed ✓';
    setTimeout(() => btn.textContent = original, 1800);
  }
