function claro() {
    const link = document.getElementById('theme-css');
    const currentHref = link.getAttribute('href');
    
    if (currentHref === 'style.css') {
        link.setAttribute('href', 'claro.css');
    } else {
        link.setAttribute('href', 'style.css');
    }
}

function mascara_tel() {
    const tel = document.activeElement;
    if (tel && tel.id.startsWith('txb-tel')) {
        let valor = tel.value.replace(/\D/g, '');
        valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
        valor = valor.replace(/(\d)(\d{4})$/, '$1-$2');
        tel.value = valor;
    }
}

function mascara_cpf() {
    const cpf = document.activeElement;
    if (cpf && cpf.id.startsWith('txb-cpf')) {
        let valor = cpf.value.replace(/\D/g, '');
        valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
        valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
        valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        cpf.value = valor;
    }
}

function mascara_rg() {
    const rg = document.activeElement;
    if (rg && rg.id.startsWith('txb-rg')) {
        let valor = rg.value.replace(/\D/g, '');
        valor = valor.replace(/(\d{2})(\d)/, '$1.$2');
        valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
        valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        rg.value = valor;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    for (let i = 0; i <= 3; i++) {
        const botaoAbrir = document.getElementById(`abrirModal${i}`);
        const modal = document.getElementById(`janelaModal${i}`);
        const botaoFechar = modal.querySelector('.fechar-modal');
        
        botaoAbrir.onclick = function() {
            modal.style.display = 'block';
        }
        
        botaoFechar.onclick = function() {
            modal.style.display = 'none';
        }
    }
    
    window.onclick = function(event) {
        if (event.target.classList.contains('janela-modal')) {
            event.target.style.display = 'none';
        }
    }
});