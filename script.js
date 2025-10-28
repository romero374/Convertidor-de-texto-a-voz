const texto = document.getElementById('texto');
const hablarBtn = document.getElementById('hablar');
const detenerBtn = document.getElementById('detener');
const vozSelect = document.getElementById('voz');

let voces = [];
function cargarVoces(){
  voces = speechSynthesis.getVoices();
  vozSelect.innerHTML = '';
  voces.forEach((v,i)=> {
    const opt = document.createElement('option');
    opt.value = i; opt.textContent = `${v.name} (${v.lang})`;
    vozSelect.appendChild(opt);
  });
}
speechSynthesis.onvoiceschanged = cargarVoces;
cargarVoces();

hablarBtn.addEventListener('click', ()=>{
  const t = texto.value.trim(); if(!t) return;
  const ut = new SpeechSynthesisUtterance(t);
  const sel = voces[vozSelect.value];
  if(sel) ut.voice = sel;
  speechSynthesis.speak(ut);
});
detenerBtn.addEventListener('click', ()=> speechSynthesis.cancel());
