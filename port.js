function togglePanel(clickedPanel) {
    // Se o painel já estiver ativo, não faz nada
    if (clickedPanel.classList.contains('active')) return;

    // Remove a classe 'active' de todos os painéis
    const panels = document.querySelectorAll('.panel');
    panels.forEach(panel => panel.classList.remove('active'));

    // Adiciona a classe 'active' ao painel clicado
    clickedPanel.classList.add('active');
}

function closePanels(event) {
    // Evita que o clique no botão "voltar" dispare o clique do painel novamente (bubbling)
    event.stopPropagation();
    
    // Remove a classe 'active' de todos os painéis, voltando ao 50/50
    const panels = document.querySelectorAll('.panel');
    panels.forEach(panel => panel.classList.remove('active'));
}