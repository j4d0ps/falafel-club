const menuDetails = {
    'FALAFEL WRAP': 'Crispy falafel wrapped in fresh saj bread with tahini sauce, vegetables, and pickles.',
    'FALAFEL PIECES': '2 SAR per 8 pieces - Golden crispy falafel pieces made from chickpeas and fresh herbs.',
    'HUMMUS PLATE': 'Creamy hummus served with olive oil, paprika, and fresh pita bread.',
    'SHAWARMA': 'Marinated chicken or beef shawarma with garlic sauce and fresh vegetables.',
    'AKKAWI CHEESE': 'Grilled akkawi cheese wrap with fresh mint and vegetables.',
    'ZAATAR WRAP': 'Fresh saj bread with zaatar, olive oil, and vegetables.',
    'LABNEH WRAP': 'Creamy labneh spread with olive oil, mint, and fresh vegetables.',
    'SAUCES': 'Choice of tahini, garlic sauce, hot sauce, or hummus.',
    'SOFT DRINKS': 'Selection of cold beverages including cola, lemon mint, and water.'
};

function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

function openModal(itemName) {
    const modal = document.getElementById('detailsModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    
    const details = menuDetails[itemName] || 'Details coming soon!';
    
    modalTitle.textContent = itemName;
    modalDescription.textContent = details;
    modal.classList.add('show');
}

function closeModal() {
    const modal = document.getElementById('detailsModal');
    modal.classList.remove('show');
}

window.onclick = function(e) {
    const modal = document.getElementById('detailsModal');
    if (e.target === modal) {
        modal.classList.remove('show');
    }
}