// Pegando os elementos do HTML que vamos usar
const btnSim = document.getElementById('btn-sim');
const btnNao = document.getElementById('btn-nao');
const mensagem = document.getElementById('mensagem');
const pergunta = document.getElementById('pergunta');
const botoesContainer = document.querySelector('.botoes');

// Variável para contar quantas vezes o botão fugiu
let contadorFugas = 0;

// Função que faz o botão "não" fugir
btnNao.addEventListener('mouseover', function() {
    // Se o botão já fugiu menos de 3 vezes, ele deve fugir
    if (contadorFugas < 3) {
        // Mudando a posição para "fixed" para que ele possa se mover livremente na tela
        btnNao.style.position = 'fixed';
        
        // Calculando uma posição aleatória na tela
        // Subtraímos um pouco para que o botão não saia totalmente da tela
        const randomX = Math.random() * (window.innerWidth - 100);
        const randomY = Math.random() * (window.innerHeight - 50);
        
        // Aplicando a nova posição ao botão
        btnNao.style.left = randomX + 'px';
        btnNao.style.top = randomY + 'px';
        
        // Aumentando o contador de fugas
        contadorFugas++;
        
        // Se já fugiu 3 vezes, o botão deve sumir completamente
        if (contadorFugas === 3) {
            // Pequeno atraso para o usuário ver que ele fugiu pela última vez antes de sumir
            setTimeout(() => {
                btnNao.style.display = 'none';
            }, 300);
        }
    }
});

// Função que acontece quando clica no botão "sim"
btnSim.addEventListener('click', function() {
    // Esconde a pergunta e os botões
    pergunta.style.display = 'none';
    botoesContainer.style.display = 'none';
    
    // Mostra a mensagem especial
    mensagem.classList.remove('hidden');
    
    // Muda a cor do fundo para ficar mais festivo
    document.body.style.backgroundColor = '#ffc8dd';
});
