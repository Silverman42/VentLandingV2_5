// "Download the app" buttons: open the right store on a phone, or a small menu on a computer
(()=>{const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),and=/Android/i.test(ua);
document.querySelectorAll('.dlb').forEach(b=>{const w=b.closest('.dlw'),m=w.querySelector('.dlm');
 b.addEventListener('click',e=>{const u=ios?b.dataset.ios:and?b.dataset.and:'';e.preventDefault();if(u&&u!=='#'){location.href=u;return}
  const o=m.hidden;document.querySelectorAll('.dlm').forEach(x=>{x.hidden=true;x.closest('.dlw').querySelector('.dlb').setAttribute('aria-expanded','false')});m.hidden=!o;b.setAttribute('aria-expanded',String(o))})});
document.addEventListener('click',e=>{if(!e.target.closest('.dlw'))document.querySelectorAll('.dlm').forEach(m=>{m.hidden=true;m.closest('.dlw').querySelector('.dlb').setAttribute('aria-expanded','false')})});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.dlm').forEach(m=>m.hidden=true)})})();
