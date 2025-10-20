// Год в футере
document.getElementById('y').textContent = new Date().getFullYear();

// Копирование URL
function copyURL(e){
  e.preventDefault();
  navigator.clipboard.writeText(location.href).then(()=>{
    const btn = e.target.closest('.btn');
    const txt = btn.textContent;
    btn.textContent = 'Ссылка скопирована';
    setTimeout(()=>btn.textContent = txt, 1500);
  });
}

// Плавный скролл
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if(el){
      e.preventDefault();
      el.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});
