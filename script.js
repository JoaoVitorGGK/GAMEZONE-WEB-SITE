document.addEventListener('DOMContentLoaded', () => {

    const cards = document.querySelectorAll('.card');
    const searchInput = document.getElementById('search-input');
    const suggestionsBox = document.getElementById('search-suggestions');

    // Lista de jogos reais cadastrados no banco de dados da busca
    const gamesDatabase = [
        "Baldur's Gate 3",
        "Batman: Arkham Knight",
        "Cyberpunk 2077",
        "EA Sports FC 24",
        "Elden Ring",
        "God of War Ragnarök",
        "Grand Theft Auto V",
        "Minecraft",
        "Resident Evil 4",
        "Sekiro: Shadows Die Twice",
        "Shadow of the Tomb Raider",
        "Silent Hill 2",
        "Sonic Frontiers",
        "Spider-Man 2",
        "Starfield",
        "Stardew Valley",
        "Street Fighter 6",
        "Super Mario Bros. Wonder"
    ];

    // Criar botões de curtida dinâmicos nos cards
    cards.forEach(card => {
        const cardContent = card.querySelector('.card-content');
        
        const likeBtn = document.createElement('button');
        likeBtn.classList.add('like-btn');
        likeBtn.innerHTML = '❤️ Curtir (<span class="like-count">0</span>)';
        cardContent.appendChild(likeBtn);

        let likes = 0;
        likeBtn.addEventListener('click', () => {
            likes++;
            const countSpan = likeBtn.querySelector('.like-count');
            countSpan.textContent = likes;
            
            likeBtn.style.transform = 'scale(1.15)';
            setTimeout(() => {
                likeBtn.style.transform = 'scale(1)';
            }, 200);
        });
    });

    // Função para filtrar os cards visíveis na página
    function filterCards(searchTerm) {
        cards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const text = card.querySelector('p').textContent.toLowerCase();

            if (title.includes(searchTerm) || text.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Sistema de Sugestões / Autocomplete
    if (searchInput && suggestionsBox) {

        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            suggestionsBox.innerHTML = '';

            if (query.length === 0) {
                suggestionsBox.classList.remove('active');
                filterCards('');
                return;
            }

            // Filtra os jogos reais da lista
            const matches = gamesDatabase.filter(game => game.toLowerCase().includes(query));

            if (matches.length > 0) {
                matches.forEach(gameName => {
                    const item = document.createElement('div');
                    item.classList.add('suggestion-item');

                    // Destaca em verde neon a letra/termo digitado
                    const regex = new RegExp(`(${query})`, 'gi');
                    const highlightedName = gameName.replace(regex, '<strong>$1</strong>');
                    
                    // Somente o símbolo de controle 🎮 e o nome do jogo
                    item.innerHTML = `🎮 ${highlightedName}`;

                    item.addEventListener('click', () => {
                        searchInput.value = gameName;
                        suggestionsBox.classList.remove('active');
                        filterCards(gameName.toLowerCase());
                    });

                    suggestionsBox.appendChild(item);
                });
                suggestionsBox.classList.add('active');
            } else {
                const noResult = document.createElement('div');
                noResult.classList.add('suggestion-item');
                noResult.style.cursor = 'default';
                noResult.style.color = '#888';
                noResult.textContent = 'Nenhum jogo encontrado.';
                suggestionsBox.appendChild(noResult);
                suggestionsBox.classList.add('active');
            }

            filterCards(query);
        });

        // Fechar dropdown ao clicar fora
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
                suggestionsBox.classList.remove('active');
            }
        });

        // Reabrir dropdown ao focar no campo com texto
        searchInput.addEventListener('focus', () => {
            if (searchInput.value.trim().length > 0) {
                suggestionsBox.classList.add('active');
            }
        });
    }

});