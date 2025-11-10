function openModal() {
  document.getElementById('modal').classList.add('modal--open');
}

function closeModal() {
  document.getElementById('modal').classList.remove('modal--open');
}

// Close modal when clicking overlay
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal__overlay')) {
    closeModal();
  }
});