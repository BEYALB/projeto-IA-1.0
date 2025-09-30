// Base de dados de nomes para detecção de gênero
const genderNames = {
    // Nomes femininos
    female: [
        'ana', 'maria', 'joana', 'carla', 'sandra', 'patricia', 'cristina', 'fernanda', 'adriana', 'vanessa',
        'juliana', 'lucia', 'eliane', 'rosana', 'denise', 'silvia', 'marcia', 'regina', 'vera', 'claudia',
        'sueli', 'margarida', 'isabel', 'beatriz', 'camila', 'laura', 'sofia', 'valentina', 'isabella', 'giovanna',
        'alice', 'helena', 'luiza', 'manuela', 'julia', 'lorena', 'lara', 'mariana', 'nicole', 'rafaella',
        'carolina', 'amanda', 'leticia', 'bruna', 'tatiana', 'daniela', 'fabiana', 'gabriela', 'natalia', 'renata',
        'andrea', 'monica', 'debora', 'eliana', 'flavia', 'graciela', 'hilda', 'irene', 'jessica', 'karen',
        'lilian', 'mirella', 'nadia', 'olivia', 'paula', 'quenia', 'rita', 'sabrina', 'tania', 'ursula',
        'viviane', 'wanda', 'xenia', 'yara', 'zilda', 'alessandra', 'bianca', 'cintia', 'diana', 'elena'
    ],
    // Nomes masculinos
    male: [
        'joao', 'pedro', 'carlos', 'antonio', 'jose', 'francisco', 'paulo', 'luis', 'marcos', 'fernando',
        'roberto', 'ricardo', 'eduardo', 'rafael', 'daniel', 'marcelo', 'felipe', 'andre', 'thiago', 'gabriel',
        'lucas', 'matheus', 'guilherme', 'arthur', 'enzo', 'bernardo', 'heitor', 'davi', 'miguel', 'samuel',
        'benjamin', 'noah', 'theo', 'enzo', 'murilo', 'joaquim', 'caio', 'vinicius', 'bento', 'diego',
        'alexandre', 'bruno', 'cristiano', 'diego', 'edson', 'fabricio', 'gustavo', 'henrique', 'igor', 'julio',
        'kleber', 'leonardo', 'marcos', 'nelson', 'osvaldo', 'pablo', 'quintino', 'rodrigo', 'sergio', 'tomas',
        'ulisses', 'victor', 'wagner', 'xavier', 'yuri', 'zeca', 'adriano', 'bruno', 'cesar', 'diego',
        'elias', 'fabio', 'gabriel', 'hugo', 'ivan', 'jorge', 'kevin', 'lucas', 'marcos', 'nelson'
    ]
};

// Mensagens personalizadas por gênero
const messages = {
    female: {
        title: "Que linda você é! 💕",
        text: "Você é uma mulher incrível, forte e especial! Seu nome é lindo e combina perfeitamente com sua personalidade única. Continue sendo essa pessoa maravilhosa que você é! ✨"
    },
    male: {
        title: "Que cara legal! 👨‍💼",
        text: "Você é um homem incrível, inteligente e especial! Seu nome tem personalidade e combina perfeitamente com quem você é. Continue sendo essa pessoa incrível! 💪"
    }
};

// Função para detectar gênero baseado no nome
function detectGender(name) {
    const cleanName = name.toLowerCase().trim();
    
    // Verifica se o nome está na lista feminina
    if (genderNames.female.includes(cleanName)) {
        return 'female';
    }
    
    // Verifica se o nome está na lista masculina
    if (genderNames.male.includes(cleanName)) {
        return 'male';
    }
    
    // Se não encontrar, tenta detectar por terminações comuns
    const femaleEndings = ['a', 'ia', 'ina', 'ana', 'ela', 'ila', 'ora', 'ara'];
    const maleEndings = ['o', 'io', 'ao', 'eo', 'io', 'us', 'as'];
    
    for (let ending of femaleEndings) {
        if (cleanName.endsWith(ending)) {
            return 'female';
        }
    }
    
    for (let ending of maleEndings) {
        if (cleanName.endsWith(ending)) {
            return 'male';
        }
    }
    
    // Se não conseguir detectar, retorna 'unknown'
    return 'unknown';
}

// Função para obter mensagem personalizada
function getPersonalizedMessage(name, gender) {
    if (gender === 'female') {
        return {
            title: `Que linda você é, ${name}! 💕`,
            text: `Olá ${name}! Você é uma mulher incrível, forte e especial! Seu nome é lindo e combina perfeitamente com sua personalidade única. Continue sendo essa pessoa maravilhosa que você é! ✨`
        };
    } else if (gender === 'male') {
        return {
            title: `Que cara legal, ${name}! 👨‍💼`,
            text: `Olá ${name}! Você é um homem incrível, inteligente e especial! Seu nome tem personalidade e combina perfeitamente com quem você é. Continue sendo essa pessoa incrível! 💪`
        };
    } else {
        return {
            title: `Olá ${name}! 👋`,
            text: `Que prazer te conhecer, ${name}! Você é uma pessoa especial e única! Seu nome é bonito e combina perfeitamente com sua personalidade. Continue sendo essa pessoa incrível que você é! ✨`
        };
    }
}

// Função para mostrar mensagem
function showMessage(name) {
    const gender = detectGender(name);
    const message = getPersonalizedMessage(name, gender);
    
    // Esconde o formulário
    document.getElementById('formCard').style.display = 'none';
    
    // Mostra a mensagem
    const messageCard = document.getElementById('messageCard');
    messageCard.style.display = 'block';
    
    // Adiciona classe de gênero para estilização
    messageCard.className = `message-card ${gender}`;
    
    // Atualiza o conteúdo da mensagem
    document.getElementById('messageTitle').textContent = message.title;
    document.getElementById('messageText').textContent = message.text;
    
    // Adiciona efeito de confete
    createConfetti();
}

// Função para resetar o formulário
function resetForm() {
    document.getElementById('formCard').style.display = 'block';
    document.getElementById('messageCard').style.display = 'none';
    document.getElementById('userName').value = '';
    document.getElementById('userName').focus();
}

// Função para criar efeito de confete
function createConfete() {
    const colors = ['#ff6b9d', '#ff8fab', '#667eea', '#764ba2', '#ff69b4', '#4169e1'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confete = document.createElement('div');
            confete.style.position = 'fixed';
            confete.style.width = '10px';
            confete.style.height = '10px';
            confete.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confete.style.left = Math.random() * window.innerWidth + 'px';
            confete.style.top = '-10px';
            confete.style.borderRadius = '50%';
            confete.style.pointerEvents = 'none';
            confete.style.zIndex = '1000';
            confete.style.animation = 'confeteFall 3s linear forwards';
            
            document.body.appendChild(confete);
            
            setTimeout(() => {
                confete.remove();
            }, 3000);
        }, i * 50);
    }
}

// Adiciona animação CSS para o confete
const style = document.createElement('style');
style.textContent = `
    @keyframes confeteFall {
        0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('nameForm');
    const nameInput = document.getElementById('userName');
    
    // Foco no input quando a página carrega
    nameInput.focus();
    
    // Event listener para o formulário
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = nameInput.value.trim();
        
        if (name) {
            // Adiciona efeito de loading
            const submitBtn = form.querySelector('.btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processando...';
            submitBtn.disabled = true;
            
            // Simula um pequeno delay para o efeito
            setTimeout(() => {
                showMessage(name);
            }, 1000);
        }
    });
    
    // Event listener para Enter no input
    nameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            form.dispatchEvent(new Event('submit'));
        }
    });
    
    // Efeito de digitação no placeholder
    const placeholder = nameInput.placeholder;
    let i = 0;
    
    function typePlaceholder() {
        if (i < placeholder.length) {
            nameInput.placeholder = placeholder.substring(0, i + 1);
            i++;
            setTimeout(typePlaceholder, 100);
        } else {
            setTimeout(() => {
                i = 0;
                nameInput.placeholder = '';
                setTimeout(typePlaceholder, 1000);
            }, 2000);
        }
    }
    
    // Inicia o efeito de digitação
    setTimeout(typePlaceholder, 1000);
});

// Função para adicionar efeitos sonoros (opcional)
function playSound(type) {
    // Cria um contexto de áudio simples
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    if (type === 'success') {
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
    }
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
}

// Adiciona som quando a mensagem é exibida
const originalShowMessage = showMessage;
showMessage = function(name) {
    playSound('success');
    originalShowMessage(name);
};
