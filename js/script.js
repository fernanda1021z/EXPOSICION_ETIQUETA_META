function showTab(n) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
    });
    document.getElementById('tab' + n).style.display = 'block';

    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab')[n].classList.add('active');
}

function copyCode(btn) {
    const codeBlock = btn.parentElement.innerText.replace('Copiar', '').trim();
    
    navigator.clipboard.writeText(codeBlock).then(() => {
        const original = btn.textContent;
        btn.textContent = '✓ Copiado!';
        setTimeout(() => btn.textContent = original, 2000);
    });
}

function updatePreview() {
    const title = document.getElementById('titleInput').value;
    const desc = document.getElementById('descInput').value;
    
    document.getElementById('previewTitle').textContent = title;
    document.getElementById('previewDesc').textContent = desc;
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('tab0').style.display = 'block';
});