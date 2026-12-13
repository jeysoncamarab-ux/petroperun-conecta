const profileButtons=[...document.querySelectorAll('.profile-button')];
const screens=[...document.querySelectorAll('.screen')];
function showScreen(name){screens.forEach(s=>s.classList.toggle('active',s.id===name));profileButtons.forEach(b=>{const active=b.dataset.screen===name;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});}
profileButtons.forEach((button,index)=>{button.addEventListener('click',()=>showScreen(button.dataset.screen));button.setAttribute('aria-pressed',String(index===0));});

document.getElementById('route-form').addEventListener('submit',event=>{
  event.preventDefault();
  const destination=document.getElementById('destination').value.trim();
  if(!destination)return;
  document.getElementById('route-result').textContent='Ruta consultada: '+destination+'. La disponibilidad mostrada es referencial.';
  const assistant=document.getElementById('route-assistant');
  assistant.hidden=false;
  assistant.textContent='Asistente IA: revisa las estaciones disponibles en el mapa y confirma la alternativa que mejor se adapte a tu recorrido.';
});

document.getElementById('supply-form').addEventListener('submit',event=>{
  event.preventDefault();
  const company=document.getElementById('company').value.trim();
  const fuel=document.getElementById('fuel').value;
  const volume=document.getElementById('volume').value;
  const documents=document.getElementById('documents').checked;
  const feedback=document.getElementById('supply-feedback');
  const status=document.getElementById('supply-status');
  if(!company||!fuel||!volume){feedback.textContent='Completa todos los datos para continuar.';return;}
  if(!documents){feedback.textContent='Falta confirmar los documentos requeridos. Adjunta o verifica los documentos antes de enviar.';status.textContent='Estado: requiere documentación';return;}
  feedback.textContent='Datos completos. Revisa la información antes de confirmar.';
  status.textContent='Estado: revisión lista (demostración; no se envió una solicitud real).';
});

document.getElementById('vehicle-form').addEventListener('submit',event=>{
  event.preventDefault();
  const vehicle=document.getElementById('vehicle').value.trim();
  const engine=document.getElementById('engine').value;
  if(!vehicle||!engine)return;
  const advice=document.getElementById('fuel-advice');
  const feedback=document.getElementById('vehicle-feedback');
  const recommendation=engine==='Diésel'?'Diésel, sujeto a las especificaciones del fabricante.':engine==='Gasolina'?'Gasolina del octanaje indicado por el fabricante.':engine==='Híbrido'?'Combustible indicado por el fabricante para el motor de combustión.':'Verifica que el sistema y el combustible sean compatibles con tu vehículo.';
  advice.textContent='Para '+vehicle+': '+recommendation;
  feedback.textContent='Esta orientación es referencial. Confirma siempre el combustible y octanaje en el manual de tu vehículo.';
});
