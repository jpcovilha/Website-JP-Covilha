<script>
  const track = document.querySelector('.carousel-track');
  const items = Array.from(track.children);
  const nextBtn = document.querySelector('.carousel-btn.next');
  const prevBtn = document.querySelector('.carousel-btn.prev');

  let index = 0;

  function updateCarousel() {
    const itemWidth = items[0].getBoundingClientRect().width + 16;
    track.style.transform = `translateX(-${index * itemWidth}px)`;
  }

  nextBtn.addEventListener('click', () => {
    index = (index + 1) % items.length;
    updateCarousel();
  });

  prevBtn.addEventListener('click', () => {
    index = (index - 1 + items.length) % items.length;
    updateCarousel();
  });

  // Auto-play
  setInterval(() => {
    index = (index + 1) % items.length;
    updateCarousel();
  }, 3500);
</script>