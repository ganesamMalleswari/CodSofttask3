 function filterItems(category, clickedButton) {
    const items = document.querySelectorAll('.service-item');
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn => btn.classList.remove('active'));
    clickedButton.classList.add('active');

    let delay = 0;
    items.forEach((item, index) => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
            item.style.animationDelay = `${delay}s`; 
            delay += 0.05; 
        } else {
            item.style.display = 'none';
        }
    });
}