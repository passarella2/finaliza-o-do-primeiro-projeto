document.addEventListener('DOMContentLoaded', () => {
    const planOptions = document.querySelectorAll('.plan-option');
    const selectedPlanSpan = document.getElementById('selected-plan');
    const planPriceSpan = document.getElementById('plan-price');
    const totalDueSpan = document.getElementById('total-due');
    const paymentForm = document.getElementById('payment-form');

    // Função para atualizar o resumo do pedido
    const updateSummary = (plan, price) => {
        // Atualiza os textos no resumo
        selectedPlanSpan.textContent = plan;
        planPriceSpan.textContent = `R$${price}`;
        totalDueSpan.textContent = `R$${price}`;
    };

    // Inicializa a seleção (Plano Premium como padrão)
    const defaultPlan = document.querySelector('.plan-option[data-plan="Premium"]');
    if (defaultPlan) {
        defaultPlan.classList.add('selected');
        updateSummary(defaultPlan.dataset.plan, defaultPlan.dataset.price);
    }

    // Adiciona evento de clique para seleção de plano
    planOptions.forEach(option => {
        option.addEventListener('click', () => {
            // 1. Remove a classe 'selected' de todos
            planOptions.forEach(opt => opt.classList.remove('selected'));

            // 2. Adiciona a classe 'selected' ao item clicado
            option.classList.add('selected');

            // 3. Atualiza o resumo do pedido
            const plan = option.dataset.plan;
            const price = option.dataset.price;
            updateSummary(plan, price);
        });
    });

    // Lógica básica de submissão do formulário
    if (paymentForm) {
        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulação de processamento de pagamento
            const selectedPlan = selectedPlanSpan.textContent;
            
            alert(`
                Assinatura confirmada!
                Plano: ${selectedPlan}
                Processando pagamento de ${totalDueSpan.textContent}.
                Obrigado por assinar o SmartStudy!
            `);
            
            // Aqui, você adicionaria o código real para enviar os dados
            // para um servidor de pagamento (Stripe, PagSeguro, etc.)
        });
    }

    // Lógica para manter o Dark Mode se o usuário já o tinha ativado
    const body = document.body;
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }
});