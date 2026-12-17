/* Caixinha de inscrição da aula "O ano que quero viver" (11/01/2027).
   Usada na página principal e em /2027. Qualquer elemento com
   data-inscricao abre a caixa; o endereço com #inscricao também.
   A aula é gratuita: a pessoa preenche nome, WhatsApp e e-mail (vai para a
   planilha de leads) e vê a confirmação da inscrição. */
(function(){
  const ENDPOINT = "https://script.google.com/macros/s/AKfycbwD0TfS4apaDp7LbPY3WYRbEskq_k6sMNvJeB5QRqDap9Adgvt9MyeXELGaSrZcDIsX5A/exec";
  const INSTAGRAM = "https://instagram.com/camilafasouza";

  const css = `
.insc{border:0;padding:0;background:transparent;width:min(470px,100% - 32px);max-height:calc(100% - 32px);margin:auto;color:var(--cafe)}
.insc::backdrop{background:rgba(74,52,38,.45);backdrop-filter:blur(2px)}
.insc-in{position:relative;background:var(--bege-2);border:1px solid var(--ouro);border-radius:6px;padding:38px 30px 30px}
.insc .fechar{position:absolute;top:10px;right:12px;width:36px;height:36px;border:0;background:transparent;font-size:1.6rem;line-height:1;color:var(--cafe-2);cursor:pointer}
.insc h2{font-size:1.7rem;margin:.35em 0 .3em}
.insc h2 em{font-style:italic}
.insc .apoio{color:var(--cafe-2);font-size:.95rem;margin-bottom:20px;line-height:1.65}
.insc form{display:grid;gap:14px}
.insc label{display:grid;gap:6px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--cafe-2);font-weight:500}
.insc input[type=text],.insc input[type=tel],.insc input[type=email]{font:400 1rem Montserrat,sans-serif;letter-spacing:0;text-transform:none;color:var(--cafe);background:#fff;border:1px solid #e3d3bf;border-radius:4px;padding:.8em .9em;width:100%}
.insc input:focus{outline:2px solid var(--ouro);outline-offset:1px;border-color:var(--ouro)}
.insc input[aria-invalid]{border-color:#b5523b}
.insc .consent{display:flex;gap:10px;align-items:flex-start;font-size:.8rem;letter-spacing:0;text-transform:none;line-height:1.5}
.insc .consent input{margin-top:3px;accent-color:var(--cafe);width:16px;height:16px;flex:none}
.insc .erro{color:#9d3f2a;font-size:.85rem}
.insc .btn{width:100%;margin-top:4px;border:0;cursor:pointer}
.insc .btn.linha{border:1px solid var(--ouro)}
.insc .seguro{font-size:.75rem;color:var(--cafe-2);text-align:center;line-height:1.6}
.insc .ok{text-align:center}
.insc .data{display:grid;gap:2px;border-top:1px solid #e3d3bf;border-bottom:1px solid #e3d3bf;padding:14px 0;margin-bottom:20px}
.insc .data strong{font:400 1.2rem "Playfair Display",Georgia,serif}
.insc .data span{font-size:.8rem;color:var(--cafe-2)}
`;

  const html = `
<dialog class="insc" id="inscricao-2027" aria-labelledby="insc-titulo">
  <div class="insc-in">
    <button class="fechar" type="button" aria-label="Fechar">×</button>
    <div id="insc-passo1">
      <span class="rotulo">Aula online · 11 de janeiro de 2027</span>
      <h2 id="insc-titulo">O ano que <em>quero viver</em></h2>
      <p class="apoio">A aula é gratuita. Deixe seus dados para garantir sua vaga e receber o link de acesso e os materiais para imprimir.</p>
      <form id="insc-form" novalidate>
        <label for="insc-nome">Seu nome
          <input type="text" id="insc-nome" autocomplete="name" placeholder="Como você gosta de ser chamada" required>
        </label>
        <label for="insc-whatsapp">WhatsApp com DDD
          <input type="tel" id="insc-whatsapp" autocomplete="tel" inputmode="tel" placeholder="(61) 99999-9999" required>
        </label>
        <label for="insc-email">Seu melhor e-mail
          <input type="email" id="insc-email" autocomplete="email" placeholder="voce@email.com" required>
        </label>
        <label class="consent" for="insc-consent">
          <input type="checkbox" id="insc-consent" required>
          <span>Aceito receber o link da aula, os materiais e outros avisos da Camila Souza por WhatsApp e e-mail.</span>
        </label>
        <p class="erro" id="insc-erro" role="alert" hidden></p>
        <button class="btn" type="submit" id="insc-enviar">Quero minha vaga gratuita</button>
        <p class="seguro">Seus dados ficam só com a Camila. Sem spam.</p>
      </form>
    </div>
    <div id="insc-passo2" class="ok" hidden>
      <span class="rotulo">Inscrição confirmada</span>
      <h2 id="insc-ola">Sua vaga está garantida!</h2>
      <p class="apoio">Perto da aula, você recebe no seu WhatsApp e no seu e-mail o link de acesso e os materiais para imprimir. Até lá, acompanhe a Camila no Instagram.</p>
      <p class="data"><strong>Segunda, 11 de janeiro de 2027</strong><span>Aula online e ao vivo</span></p>
      <a class="btn" href="${INSTAGRAM}" target="_blank" rel="noopener">Seguir @camilafasouza</a>
    </div>
  </div>
</dialog>`;

  function iniciar(){
    const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    document.body.insertAdjacentHTML('beforeend',html);
    const cx=document.getElementById('inscricao-2027');
    const $=id=>document.getElementById(id);
    const abrir=e=>{if(e)e.preventDefault();cx.showModal();if(!$('insc-passo1').hidden)$('insc-nome').focus();};
    document.querySelectorAll('[data-inscricao]').forEach(b=>b.addEventListener('click',abrir));
    if(location.hash==='#inscricao')abrir();
    cx.querySelector('.fechar').addEventListener('click',()=>cx.close());
    cx.addEventListener('click',e=>{if(e.target===cx)cx.close();});

    const tel=$('insc-whatsapp');
    const mascara=function(v){let d=v.replace(/\D/g,'');if(d.length>11&&d.startsWith('55'))d=d.slice(2);d=d.slice(0,11);
      if(!d.length)return '';if(d.length<=2)return '('+d;
      let f='('+d.slice(0,2)+') '+d.slice(2,7);if(d.length>7)f+='-'+d.slice(7);return f;};
    tel.addEventListener('input',()=>{tel.value=mascara(tel.value);});

    $('insc-form').addEventListener('submit',async e=>{
      e.preventDefault();
      const nome=$('insc-nome'),email=$('insc-email'),cons=$('insc-consent'),erro=$('insc-erro'),btn=$('insc-enviar');
      [nome,tel,email].forEach(i=>i.removeAttribute('aria-invalid'));
      let dig=tel.value.replace(/\D/g,'');if(dig.length>11&&dig.startsWith('55'))dig=dig.slice(2);let msg='',campo=null;
      if(nome.value.trim().length<2){msg='Digite seu nome.';campo=nome;}
      else if(dig.length!==11||dig[2]!=='9'){msg='Digite seu WhatsApp com DDD e o 9 na frente, por exemplo (61) 99999-9999.';campo=tel;}
      else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())){msg='Digite um e-mail válido.';campo=email;}
      else if(!cons.checked){msg='Marque a caixinha de autorização para continuar.';}
      if(msg){erro.textContent=msg;erro.hidden=false;if(campo){campo.setAttribute('aria-invalid','true');campo.focus();}return;}
      erro.hidden=true;btn.disabled=true;btn.textContent='Enviando…';
      const dados=new URLSearchParams({nome:nome.value.trim(),whatsapp:dig,email:email.value.trim(),origem:'inscricao-aula-2027',pagina:location.href});
      try{await fetch(ENDPOINT,{method:'POST',mode:'no-cors',body:dados});}catch(_){}
      $('insc-ola').textContent=nome.value.trim().split(' ')[0]+', sua vaga está garantida!';
      $('insc-passo1').hidden=true;$('insc-passo2').hidden=false;
    });

  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();
