/* Caixinha de inscrição da aula "O ano que quero viver" (11/01/2027).
   Usada na página principal e em /2027. Qualquer elemento com
   data-inscricao abre a caixa; o endereço com #inscricao também.
   1) a pessoa preenche nome, WhatsApp e e-mail (vai para a planilha de leads);
   2) aparecem as formas de pagamento: cartão (link InfinitePay) ou Pix. */
(function(){
  const ENDPOINT = "https://script.google.com/macros/s/AKfycbwD0TfS4apaDp7LbPY3WYRbEskq_k6sMNvJeB5QRqDap9Adgvt9MyeXELGaSrZcDIsX5A/exec";
  const LINK_CARTAO = "https://link.infinitepay.io/camilafasouza1511/VC1D-PTql5J8qcQ-49,90";
  const CHAVE_PIX = "01054786100";
  const VALOR = "R$ 49,90";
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
.insc .resumo{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid #e3d3bf;border-bottom:1px solid #e3d3bf;padding:12px 0;margin-bottom:18px;font-size:.9rem;color:var(--cafe-2)}
.insc .resumo{gap:14px}
.insc .resumo strong{font:400 1.35rem "Playfair Display",Georgia,serif;color:var(--cafe);white-space:nowrap}
.insc .opcoes{display:grid;gap:12px}
.insc .pix{display:none;margin-top:6px;background:#fff;border:1px solid #e3d3bf;border-radius:4px;padding:18px;text-align:center}
.insc .pix.on{display:block}
.insc .pix small{display:block;font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:var(--cafe-2)}
.insc .pix code{display:block;font:500 1.25rem/1.4 Montserrat,sans-serif;letter-spacing:.06em;margin:6px 0 12px;word-break:break-all}
.insc .pix p{font-size:.85rem;color:var(--cafe-2);line-height:1.6;margin-top:12px}
.insc .pix a{color:var(--cafe)}
.insc .copiar{padding:.8em 1.4em;font-size:.68rem}
`;

  const html = `
<dialog class="insc" id="inscricao-2027" aria-labelledby="insc-titulo">
  <div class="insc-in">
    <button class="fechar" type="button" aria-label="Fechar">×</button>
    <div id="insc-passo1">
      <span class="rotulo">Aula online · 11 de janeiro de 2027</span>
      <h2 id="insc-titulo">O ano que <em>quero viver</em></h2>
      <p class="apoio">Preencha seus dados para garantir sua vaga. Na próxima tela você escolhe como pagar.</p>
      <form id="insc-form" novalidate>
        <label for="insc-nome">Seu nome
          <input type="text" id="insc-nome" autocomplete="name" placeholder="Como você gosta de ser chamada" required>
        </label>
        <label for="insc-whatsapp">WhatsApp com DDD
          <input type="tel" id="insc-whatsapp" autocomplete="tel" inputmode="tel" placeholder="(61) 90000-0000" required>
        </label>
        <label for="insc-email">Seu melhor e-mail
          <input type="email" id="insc-email" autocomplete="email" placeholder="voce@email.com" required>
        </label>
        <label class="consent" for="insc-consent">
          <input type="checkbox" id="insc-consent" required>
          <span>Aceito receber as informações da aula e outros avisos da Camila Souza por WhatsApp e e-mail.</span>
        </label>
        <p class="erro" id="insc-erro" role="alert" hidden></p>
        <button class="btn" type="submit" id="insc-enviar">Continuar para o pagamento</button>
        <p class="seguro">Seus dados ficam só com a Camila. Sem spam.</p>
      </form>
    </div>
    <div id="insc-passo2" hidden>
      <span class="rotulo">Pagamento</span>
      <h2 id="insc-ola">Falta pouco!</h2>
      <p class="apoio">Escolha como prefere pagar. Após efetuar o pagamento, a sua inscrição está garantida e o link da aula chega no seu WhatsApp e no seu e-mail.</p>
      <div class="resumo"><span>O ano que quero viver · 11/01/2027</span><strong>${VALOR}</strong></div>
      <div class="opcoes">
        <a class="btn" id="insc-cartao" href="${LINK_CARTAO}" target="_blank" rel="noopener">Pagar com cartão de crédito</a>
        <button class="btn linha" type="button" id="insc-pix-btn" aria-expanded="false" aria-controls="insc-pix">Pagar com Pix</button>
        <div class="pix" id="insc-pix">
          <small>Chave Pix</small>
          <code id="insc-chave">${CHAVE_PIX}</code>
          <button class="btn linha copiar" type="button" id="insc-copiar">Copiar chave</button>
          <p>Valor: <strong>${VALOR}</strong>. Após efetuar o pagamento, a sua inscrição está garantida. Perto da aula, você recebe o link de acesso no seu WhatsApp e no seu e-mail.</p>
        </div>
      </div>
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
    tel.addEventListener('input',()=>{let d=tel.value.replace(/\D/g,'').slice(0,11),f=d;
      if(d.length>2)f='('+d.slice(0,2)+') '+d.slice(2);
      if(d.length>7)f='('+d.slice(0,2)+') '+d.slice(2,d.length-4)+'-'+d.slice(-4);
      tel.value=f;});

    $('insc-form').addEventListener('submit',async e=>{
      e.preventDefault();
      const nome=$('insc-nome'),email=$('insc-email'),cons=$('insc-consent'),erro=$('insc-erro'),btn=$('insc-enviar');
      [nome,tel,email].forEach(i=>i.removeAttribute('aria-invalid'));
      const dig=tel.value.replace(/\D/g,'');let msg='',campo=null;
      if(nome.value.trim().length<2){msg='Digite seu nome.';campo=nome;}
      else if(dig.length<10){msg='Digite seu WhatsApp com DDD.';campo=tel;}
      else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())){msg='Digite um e-mail válido.';campo=email;}
      else if(!cons.checked){msg='Marque a caixinha de autorização para continuar.';}
      if(msg){erro.textContent=msg;erro.hidden=false;if(campo){campo.setAttribute('aria-invalid','true');campo.focus();}return;}
      erro.hidden=true;btn.disabled=true;btn.textContent='Enviando…';
      const dados=new URLSearchParams({nome:nome.value.trim(),whatsapp:dig,email:email.value.trim(),origem:'inscricao-aula-2027',pagina:location.href});
      try{await fetch(ENDPOINT,{method:'POST',mode:'no-cors',body:dados});}catch(_){}
      $('insc-ola').textContent=nome.value.trim().split(' ')[0]+', falta pouco!';
      $('insc-passo1').hidden=true;$('insc-passo2').hidden=false;
    });

    $('insc-pix-btn').addEventListener('click',()=>{const p=$('insc-pix');const on=p.classList.toggle('on');$('insc-pix-btn').setAttribute('aria-expanded',on);});
    $('insc-copiar').addEventListener('click',async()=>{const b=$('insc-copiar');
      try{await navigator.clipboard.writeText(CHAVE_PIX);}catch(_){const r=document.createRange();r.selectNodeContents($('insc-chave'));const s=getSelection();s.removeAllRanges();s.addRange(r);document.execCommand('copy');}
      b.textContent='Chave copiada!';setTimeout(()=>b.textContent='Copiar chave',2500);});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();
