

// Interatividade mínima: menu dropdown, hamburger, toasts, validação simples

document.addEventListener('DOMContentLoaded', ()=>{
  const hamb = document.querySelector('.hamburger');
  const nav = document.querySelector('.main-nav');
  const toast = document.getElementById('toast');

  // Hambúrguer toggle (mobile)
  if (hamb && nav) {
    hamb.addEventListener('click', ()=>{
      const expanded = hamb.getAttribute('aria-expanded') === 'true';
      hamb.setAttribute('aria-expanded', String(!expanded));
      // alterna visibilidade simples
      if (nav.style.display === 'block') nav.style.display = '';
      else nav.style.display = 'block';
    });
  }

  // Submenu
  const subToggle = document.querySelector('.sub-toggle');
  const hasSub = document.querySelector('.has-sub');
  if (subToggle && hasSub) {
    subToggle.addEventListener('click', (e)=>{
      const open = hasSub.classList.toggle('open');
      subToggle.setAttribute('aria-expanded', String(open));
    });
    // fechar submenu ao clicar fora
    document.addEventListener('click', (e)=>{
      if (!hasSub.contains(e.target) && hasSub.classList.contains('open')) {
        hasSub.classList.remove('open');
        subToggle.setAttribute('aria-expanded','false');
      }
    });
  }

  // Toasts from buttons
  document.querySelectorAll('[data-toast]').forEach(btn=>{
    btn.addEventListener('click', (ev)=>{
      ev.preventDefault();
      showToast(btn.getAttribute('data-toast'));
    });
  });

  function showToast(text){
    if(!toast) return;
    toast.textContent = text;
    toast.classList.add('show');
    // pequena animação de aparição
    toast.style.opacity = '0';
    toast.style.display = 'block';
    setTimeout(()=>{ toast.style.transition = 'opacity .2s'; toast.style.opacity = '1'; }, 10);
    setTimeout(()=>{ 
      toast.style.opacity = '0'; 
      setTimeout(()=>{ toast.classList.remove('show'); toast.style.display = 'none'; toast.style.transition = ''; }, 250);
    }, 2200);
  }

  // Form validation (visual)
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      let valid = true;
      ['name','email','message'].forEach(id=>{
        const el = form.querySelector('#'+id);
        const err = el.nextElementSibling;
        if(!el.checkValidity()){
          valid = false;
          // message padrão do navegador ou custom
          err.textContent = el.validationMessage || 'Campo inválido';
        } else {
          err.textContent = '';
        }
      });

      if(valid){
        showToast('Mensagem enviada (simulada)');
        form.reset();
      } else {
        showToast('Corrija os campos obrigatórios');
      }
    });

    // limpar mensagens de erro ao digitar
    form.addEventListener('input', (e)=>{
      const target = e.target;
      const err = target.nextElementSibling;
      if(err && err.classList.contains('field-error')){
        if(target.checkValidity()) err.textContent = '';
      }
    });
  }

  // improve keyboard accessibility: close mobile nav with escape
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape'){
      if(nav && nav.style.display === 'block') nav.style.display = '';
      if(hasSub && hasSub.classList.contains('open')) {
        hasSub.classList.remove('open');
        if(subToggle) subToggle.setAttribute('aria-expanded','false');
      }
    }
  });
});

const themeButton = document.getElementById("theme-toggle");
let mode = 0; // 0 = normal, 1 = dark, 2 = alto contraste

themeButton.addEventListener("click", () => {
  const body = document.body;
  body.classList.remove("dark-mode", "high-contrast");

  mode = (mode + 1) % 3; // alterna entre os três modos

  if (mode === 1) {
    body.classList.add("dark-mode");
    themeButton.textContent = "☀️ Modo Claro";
  } else if (mode === 2) {
    body.classList.add("high-contrast");
    themeButton.textContent = "⚡ Contraste Alto";
  } else {
    themeButton.textContent = "🌙 Modo Escuro";
  }
});
