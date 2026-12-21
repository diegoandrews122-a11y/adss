document.addEventListener("DOMContentLoaded",()=>{
  const field=document.getElementById("letter-text"),button=document.getElementById("save-letter"),status=document.getElementById("save-status");
  const key="diego-vitoria-declaracao";
  field.value=localStorage.getItem(key)||"";
  button.addEventListener("click",()=>{localStorage.setItem(key,field.value);status.textContent="Mensagem guardada neste navegador. ♡";});
});