const cards = document.querySelectorAll('.card');

function activateCard(selectedCard) {
  cards.forEach(card => {
    const isActive = card === selectedCard;
    card.classList.toggle('active', isActive);
    card.setAttribute('aria-pressed', isActive);
  });
}

cards.forEach(card => {
  card.addEventListener('click', () => {
    activateCard(card);
  });

  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activateCard(card);
    }
  });
});
