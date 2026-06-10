/**
 * ==========================================================================
 * 1. CONTROLE DO MODO ESCURO (ACESSIBILIDADE)
 * ==========================================================================
 * Permite alternar o tema da página entre claro e escuro, salvando a 
 * preferência do usuário no navegador (localStorage).
 */
function toggleTheme() {
    // Detecta o tema atual baseado no atributo do HTML
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme = 'light';

    if (currentTheme !== 'dark') {
        newTheme = 'dark';
    }

    // Aplica o novo tema no DOM
    document.documentElement.setAttribute('data-theme', newTheme);
    
    // Salva a escolha para manter o tema ao atualizar a página
    localStorage.setItem('theme', newTheme);
}

/**
 * ==========================================================================
 * 2. SIMULADOR DE IMPACTO AMBIENTAL (CÁLCULOS MATEMÁTICOS)
 * ==========================================================================
 * Recebe a área em hectares, valida o dado de entrada e calcula a estimativa
 * de retenção de CO2 com base em dados técnicos de plantio direto.
 */
function calcularImpacto() {
    const hectaresInput = document.getElementById('hectares');
    const resultadoDiv = document.getElementById('resultado');
    
    // Converte o valor do input para número flutuante
    const hectares = parseFloat(hectaresInput.value);

    // Validação de segurança (impede números negativos, vazios ou textos)
    if (isNaN(hectares) || hectares <= 0) {
        resultadoDiv.style.display = 'block';
        resultadoDiv.style.backgroundColor = 'rgba(244, 67, 54, 0.1)'; // Fundo vermelho claro
        resultadoDiv.style.color = '#d32f2f'; // Texto vermelho
        resultadoDiv.innerHTML = '⚠️ Por favor, insira um número válido e maior que zero de hectares.';
        return;
    }

    /**
     * Métrica Técnica de Sustentabilidade:
     * Em média, técnicas de manejo sustentável (como o Sistema de Plantio Direto) 
     * conseguem fixar/reter cerca de 2.4 toneladas de CO2 equivalente por hectare ao ano.
     */
    const co2Retido = (hectares * 2.4).toFixed(1);

    // Formata o resultado para exibição em tela com estilização de sucesso
    resultadoDiv.style.display = 'block';
    resultadoDiv.style.backgroundColor = 'rgba(76, 175, 80, 0.1)'; // Fundo verde claro
    resultadoDiv.style.color = 'var(--primary)'; // Usa a cor principal do CSS
    resultadoDiv.innerHTML = `🌱 <strong>Excelente!</strong> Sua propriedade de