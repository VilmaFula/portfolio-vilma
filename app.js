// Adiciona um evento de escuta para o formulário
document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('formulario');
    
    // --- 1. Lógica do Formulário de Contato ---
    if (formulario) {
        formulario.addEventListener('submit', function(event) {
            event.preventDefault(); // Impede o envio padrão do formulário

            const nome = formulario.querySelector('input[type="text"]').value.trim();
            const email = formulario.querySelector('input[type="email"]').value.trim();
            const mensagem = formulario.querySelector('textarea').value.trim();
            
            // Validação básica
            if (nome === '' || email === '' || mensagem === '') {
                alert('Por favor, preencha todos os campos do formulário.');
                return;
            }

            // Simulação de envio de dados
            console.log('Dados a serem enviados:');
            console.log('Nome:', nome);
            console.log('Email:', email);
            console.log('Mensagem:', mensagem);

            // Mensagem de sucesso (Na vida real, você enviaria isso para um servidor)
            alert('✅ Mensagem enviada com sucesso! Em breve entrarei em contato.');

            // Limpa o formulário após o "envio"
            formulario.reset();
        });
    }

    // --- 2. Efeito de destaque para o link ativo ao rolar a página ---
    const sections = document.querySelectorAll('section, main');
    const navLinks = document.querySelectorAll('.menu-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollYPosition = window.scrollY;
        
        // Melhoria: Detecta se o usuário está no final da página
        const isAtBottom = (window.innerHeight + scrollYPosition) >= document.body.offsetHeight - 5; // Margem de 5px

        // Se estiver no final, força 'contatos' como a seção ativa
        if (isAtBottom) {
            current = 'contatos';
        } else {
            // Caso contrário, usa a lógica de scroll para determinar a seção
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 80; // Ajuste para o offset da barra de navegação
                if (scrollYPosition >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });
        }
        
        // Aplica a classe 'active' ao link correto
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});