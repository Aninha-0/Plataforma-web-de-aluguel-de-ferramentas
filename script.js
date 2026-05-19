document.addEventListener('DOMContentLoaded', () => {
    
    // Captura todos os botões de navegação avançar/voltar
    const navButtons = document.querySelectorAll('.btn-next');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Descobre qual é a próxima tela usando o atributo data-next
            const nextScreenNumber = button.getAttribute('data-next');
            const targetScreen = document.getElementById(`tela${nextScreenNumber}`);

            if (targetScreen) {
                // Esconde a tela visível no momento
                document.querySelector('.screen.active').classList.remove('active');
                
                // Exibe a tela de destino
                targetScreen.classList.add('active');
                
                // Joga a barra de rolagem do navegador de volta para o topo
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    // Configuração do botão do YouTube
    const youtubeBtn = document.getElementById('btnYoutube');
    if (youtubeBtn) {
        youtubeBtn.addEventListener('click', () => {
            // INSIRA O SEU LINK REAL DO YOUTUBE ABAIXO
            const urlDoVideo = "https://www.youtube.com/watch?v=Ugx1SmFy64E&t=28s"; 
            window.open(urlDoVideo, '_blank');
        });
    }
});
