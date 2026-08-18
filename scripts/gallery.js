/**
 * Gallery Filter and Lightbox Modal Functionality
 */

document.addEventListener('DOMContentLoaded', () => {
  // Filter Tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  // Modal Lightbox Elements
  const modalOverlay = document.getElementById('gallery-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalDescription = document.getElementById('modal-description');
  const modalImg = document.getElementById('modal-image');

  // 1. Filtering Logic
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 10);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // 2. Lightbox Modal Logic
  function openModal(item) {
    if (!modalOverlay) return;

    const title = item.getAttribute('data-title') || 'Project Showcase';
    const category = item.getAttribute('data-category-label') || 'Design';
    const desc = item.getAttribute('data-desc') || 'Detail lengkap dari proyek kreatif kami.';
    const imgSrc = item.getAttribute('data-src') || '';

    if (modalTitle) modalTitle.textContent = title;
    if (modalCategory) modalCategory.textContent = category;
    if (modalDescription) modalDescription.textContent = desc;
    if (modalImg && imgSrc) modalImg.src = imgSrc;

    modalOverlay.classList.add('is-active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('is-active');
    document.body.style.overflow = '';
  }

  // Attach click to gallery items
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      openModal(item);
    });
  });

  // Attach close event listeners
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('is-active')) {
      closeModal();
    }
  });
});
