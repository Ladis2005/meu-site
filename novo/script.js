// script.js
document.addEventListener('DOMContentLoaded', () => {
  const options = document.querySelectorAll('.option');
  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modalTitle');
  const modalText = document.getElementById('modalText');
  const closeBtn = document.getElementById('closeBtn');
  const confirmBtn = document.getElementById('confirmBtn');
  const cancelBtn = document.getElementById('cancelBtn');

  let selected = null;

  options.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.type;
      const price = btn.dataset.price;
      selected = { type, price };

      modalTitle.textContent = `Comprar — ${type}`;
      modalText.textContent = `Tem a certeza que deseja adquirir "${type}" por ${price} MT?`;
      openModal();
    });
  });

  function openModal() {
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
  }
  function closeModal() {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  }

  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  confirmBtn.addEventListener('click', () => {
    // Aqui você enviaria a informação para o servidor.
    // Por agora exibimos um alerta simples e fechamos.
    if (!selected) return;
    alert(`Pedido enviado:\n${selected.type} — ${selected.price} MT\n\n(Exemplo: aqui você faria um POST para o servidor)`);
    closeModal();
  });

  // fechar modal clicando fora do conteúdo
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
});