import"./pwa-Dtf0izBC.js";import{e as u,t as b,$ as v,u as S,d as U,o as _,g as K,r as Q,l as H,s as D,a as F,b as V,v as J,c as W,p as Y,f as X,h as Z,i as A,C as T,A as aa,j as ea,k as ta,m as ia}from"./mapviewer-v15.js";const __XT=[{"nome": "Poção de Cura", "categoria": "Poções", "peso": "0,5 kg", "preco": "50 PO (sugestão)", "descricao": "Cura. Recupera 2d4 + 4 PV. A mais comum. Usar é uma ação bônus ou ação, conforme a regra da mesa. Pode ser bebida ou dada a outro personagem."}, {"nome": "Poção de Cura Maior", "categoria": "Poções", "peso": "0,5 kg", "preco": "150 PO (sugestão)", "descricao": "Cura. Recupera 4d4 + 4 PV. Versão mais forte, para níveis intermediários."}, {"nome": "Poção de Cura Superior", "categoria": "Poções", "peso": "0,5 kg", "preco": "500 PO (sugestão)", "descricao": "Cura. Recupera 8d4 + 8 PV. Cura pesada, usada em combates difíceis."}, {"nome": "Poção de Cura Suprema", "categoria": "Poções", "peso": "0,5 kg", "preco": "1500 PO (sugestão)", "descricao": "Cura. Recupera 10d4 + 20 PV. A mais poderosa de cura. Rara e cara."}, {"nome": "Antitoxina", "categoria": "Poções", "peso": "0,5 kg", "preco": "50 PO (sugestão)", "descricao": "Cura. Vantagem em testes contra veneno por 1 hora. Protege contra venenos. Não cura o veneno já ativo."}, {"nome": "Poção de Escalada", "categoria": "Poções", "peso": "0,5 kg", "preco": "75 PO (sugestão)", "descricao": "Movimento. Ganha velocidade de escalada igual à de movimento por 1 hora. Ótima para paredes, abismos e escapar de perigos."}, {"nome": "Poção de Voo", "categoria": "Poções", "peso": "0,5 kg", "preco": "500 PO (sugestão)", "descricao": "Movimento. Ganha velocidade de voo de 18 m por 1 hora. Permite voar. Muito útil para explorar e fugir."}, {"nome": "Poção de Respirar na Água", "categoria": "Poções", "peso": "0,5 kg", "preco": "100 PO (sugestão)", "descricao": "Movimento. Respira debaixo d'água por 1 hora. Para aventuras submersas, rios e ruínas afogadas."}, {"nome": "Poção de Forma Gasosa", "categoria": "Poções", "peso": "0,5 kg", "preco": "200 PO (sugestão)", "descricao": "Movimento. Vira uma névoa por 1 hora. Passa por frestas e atravessa portas fechadas."}, {"nome": "Poção de Etereidade", "categoria": "Poções", "peso": "0,5 kg", "preco": "500 PO (sugestão)", "descricao": "Movimento. Entra no Plano Etéreo por 1 hora. Atravessa paredes e fica invisível para quem está no plano físico."}, {"nome": "Poção de Força de Gigante", "categoria": "Poções", "peso": "0,5 kg", "preco": "500 PO (sugestão)", "descricao": "Força e Tamanho. Força vira 21 (Gigante das Colinas) ou mais, conforme o tipo, por 1 hora. Há tipos diferentes de gigante, cada um com valor próprio."}, {"nome": "Poção de Crescimento", "categoria": "Poções", "peso": "0,5 kg", "preco": "150 PO (sugestão)", "descricao": "Força e Tamanho. Você fica maior, com mais dano e força por 10 minutos. Bom para combates corpo a corpo."}, {"nome": "Poção de Redução", "categoria": "Poções", "peso": "0,5 kg", "preco": "150 PO (sugestão)", "descricao": "Força e Tamanho. Você fica menor, com menos peso e mais discrição por 1 hora. Útil para se esconder e passar por lugares apertados."}, {"nome": "Poção de Invisibilidade", "categoria": "Poções", "peso": "0,5 kg", "preco": "150 PO (sugestão)", "descricao": "Mente e Sentidos. Você fica invisível por 1 hora (ou até atacar). Um dos efeitos mais úteis para furtividade."}, {"nome": "Poção de Clarividência", "categoria": "Poções", "peso": "0,5 kg", "preco": "500 PO (sugestão)", "descricao": "Mente e Sentidos. Vê e ouve a distância por 10 minutos. Permite espionar lugares antes de entrar."}, {"nome": "Poção de Leitura da Mente", "categoria": "Poções", "peso": "0,5 kg", "preco": "500 PO (sugestão)", "descricao": "Mente e Sentidos. Lê pensamentos superficiais por 1 hora. Ajuda em interrogatórios e negociações."}, {"nome": "Poção de Heroísmo", "categoria": "Poções", "peso": "0,5 kg", "preco": "180 PO (sugestão)", "descricao": "Mente e Sentidos. Recebe PV temporários e imunidade a medo por 1 hora. Dá coragem para enfrentar qualquer inimigo."}, {"nome": "Poção de Resistência", "categoria": "Poções", "peso": "0,5 kg", "preco": "300 PO (sugestão)", "descricao": "Mente e Sentidos. Resistência a um tipo de dano por 1 hora. Tipos comuns: fogo, frio, ácido, relâmpago, trovão, veneno e outros."}, {"nome": "Poção de Velocidade", "categoria": "Poções", "peso": "0,5 kg", "preco": "400 PO (sugestão)", "descricao": "Combate. Ganha ação extra por turno por 1 minuto. Uma das mais fortes para combate. Pode causar exaustão depois."}, {"nome": "Poção de Veneno", "categoria": "Poções", "peso": "0,5 kg", "preco": "150 PO (sugestão)", "descricao": "Perigosas. Causa dano de veneno se for ingerida. Pode ser usada em armas ou em inimigos. Muito perigosa se bebida sem querer."}, {"nome": "Poção de Amizade com Animais", "categoria": "Poções", "peso": "0,5 kg", "preco": "200 PO (sugestão)", "descricao": "Outras. Animais podem ficar amistosos por 1 hora. Testes para convencer animais têm vantagem."}, {"nome": "Poção do Sono (homebrew)", "categoria": "Poções", "peso": "0,5 kg", "preco": "100 PO (sugestão)", "descricao": "Homebrew. Quem bebe ou recebe a poção faz um teste de Constituição (CD 13). Se falhar, cai inconsciente por 1 minuto. Acorda se sofrer dano ou se alguém gastar uma ação para sacudi-lo. Ótima para deixar guardas fora de combate. Não é regra oficial: use se o mestre aprovar."}, {"nome": "Poção de Paralisia (homebrew)", "categoria": "Poções", "peso": "0,5 kg", "preco": "150 PO (sugestão)", "descricao": "Homebrew. Quem bebe ou recebe a poção faz um teste de Constituição (CD 13). Se falhar, fica paralisado por 1 minuto. No fim de cada um dos turnos dele, pode repetir o teste para encerrar o efeito antes. Não é regra oficial: use se o mestre aprovar."}, {"nome": "Manto do Sussurro Roubado", "categoria": "Itens Mágicos", "peso": "", "preco": "", "descricao": "Item Maravilhoso, Raro (requer sintonização por um Ladino). Ocultação Oportunista: pode usar Esconder em Meia-luz ou atrás de Cobertura Parcial, e tem Vantagem em Furtividade. Passos Sem Eco: não perde a Invisibilidade ao fazer barulho ao andar ou escalar, e criaturas têm Desvantagem em Percepção baseada em audição. Véu de Fuga (3 cargas, recupera 1d3 por dia ao anoitecer): Desvanecer na Penumbra (usa Esconder em campo aberto ao terminar o turno em sombra ou cobertura) e Conjuração Silenciosa (remove o componente Verbal de ilusão ou encantamento sem quebrar a Invisibilidade)."}, {"nome": "Kit de Disfarce", "categoria": "Kits e Instrumentos", "peso": "1,5 kg", "preco": "25 PO", "descricao": "Cosméticos, tinturas e pequenos acessórios para alterar a aparência. Com o kit, você tem Vantagem em testes de Carisma (Enganação) para se disfarçar. Confira o texto no livro."}, {"nome": "Kit de Veneno", "categoria": "Kits e Instrumentos", "peso": "1 kg", "preco": "50 PO", "descricao": "Ferramentas e frascos para preparar e aplicar venenos. Permite fabricar venenos conforme as regras da mesa. Confira o texto no livro."}];let C;async function sa(){if(C)return C;try{const e=new URL("data/",document.baseURI);C=[...((await(await fetch(new URL("itens-comuns.json",e))).json()).itens||[]),...__XT]}catch{C=[...__XT]}return C}const E=(e,a=()=>!0)=>(e||[]).map((i,n)=>({o:i,i:n})).filter(({o:i})=>a(i)).sort((i,n)=>n.o.iniciativa-i.o.iniciativa||i.i-n.i).map(({o:i})=>i);function k(e,a){const i=E(e==null?void 0:e.ordem,a);return i.length?e.turnoRef&&i.some(n=>n.ref===e.turnoRef)?e.turnoRef:(i[(e==null?void 0:e.turno)||0]||i[0]).ref:null}function R(e,a,i){const n=E(e==null?void 0:e.ordem,i);let t=(e==null?void 0:e.rodada)||1;if(!n.length)return{turnoRef:null,rodada:t};const o=k(e,i);let l=n.findIndex(r=>r.ref===o)+a;return l>=n.length?(l=0,t+=1):l<0&&(l=n.length-1,t=Math.max(1,t-1)),{turnoRef:n[l].ref,rodada:t}}function oa(e,a,i){var r;const n=E(e==null?void 0:e.ordem,i),t=k(e,i),o=((e==null?void 0:e.ordem)||[]).filter(m=>m.ref!==a);let l=t;if(t===a){const m=n.findIndex(d=>d.ref===a);l=((r=n[m+1]||n.find(d=>d.ref!==a))==null?void 0:r.ref)??null}return{ordem:o,turnoRef:l}}function na(e,a,i,n){return{ordem:((e==null?void 0:e.ordem)||[]).map(t=>t.ref===a?{...t,iniciativa:i}:t),turnoRef:k(e,n)}}const ra=[["jogadores","🧑‍🤝‍🧑","Jogadores"],["combate","⚔️","Combate"],["npcs","🎭","NPCs"],["historia","📖","História"],["sessao","🗓️","Sessão"],["itens","🎒","Itens"],["mapas","🗺️","Mapas"],["musica","🎵","Música"]],B={};function L(e,a,i=600){clearTimeout(B[e]),B[e]=setTimeout(a,i)}const la=()=>Math.floor(Math.random()*20)+1,x=e=>e.replace(":","_"),z=e=>String(e||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();function ca(e){const a=String(e||"").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);return a?a[1]:null}function da(e){const a=String(e||"").match(/open\.spotify\.com\/(track|album|playlist|artist)\/([a-zA-Z0-9]+)/);return a?`https://open.spotify.com/embed/${a[1]}/${a[2]}`:null}const ma=e=>/\.(mp3|ogg|wav|m4a|flac)(\?.*)?$/i.test(String(e||""));function pa(e){const a=ca(e);if(a)return{tipo:"youtube",videoId:a};const i=da(e);return i?{tipo:"spotify",embedUrl:i}:ma(e)?{tipo:"audio"}:{tipo:"link"}}function ua(e){const{S:a}=e,i=a.combat||{ordem:[],turno:0,rodada:1},n=i.ordem||[],t=d=>{if(d.startsWith("pc:")){const c=a.chars.find(f=>f.id===d.slice(3));return c?{nome:c.name,tipo:"pc",ca:U(c,a.comp).ac,pv:c.state.hp.current,pvMax:c.state.hp.max}:null}const p=a.npcs.find(c=>c.id===d.slice(4));return p?{nome:p.nome,tipo:"npc",ca:p.ca??"—",pv:p.pvAtual??0,pvMax:p.pvMax??0}:null},o=new Set(n.map(d=>d.ref)),l=[...a.chars.filter(d=>!o.has("pc:"+d.id)).map(d=>({ref:"pc:"+d.id,nome:d.name,tipo:"pc"})),...a.npcs.filter(d=>d.tipo==="combate"&&!o.has("npc:"+d.id)).map(d=>({ref:"npc:"+d.id,nome:d.nome,tipo:"npc"}))],r=E(n,d=>t(d.ref)).map(d=>({...d,r:t(d.ref)})),m=k(i,d=>t(d.ref));return`<div class="stack">
    ${n.length?`<div class="card row" style="justify-content:space-between">
      <div class="row"><b style="font-size:1.1rem">Rodada ${i.rodada||1}</b>
        <button class="btn small" id="c-prev">◂ Turno</button><button class="btn small" id="c-next">Turno ▸</button></div>
      <button class="btn small danger" id="c-end">Encerrar combate</button>
    </div>`:""}
    <div class="card stack">
      <h2>Iniciativa</h2>
      ${r.length?r.map((d,p)=>`<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:.4rem 0" data-init-row="${d.ref}">
        <div class="row">${d.ref===m?'<span class="chip" style="border-color:var(--accent);color:var(--accent)">▶ agora</span>':""}
          <span>${d.r.tipo==="npc"?"🎭":"🧑"} <b>${u(d.r.nome)}</b></span></div>
        <div class="row">
          <label class="muted" style="margin:0" for="init-${x(d.ref)}">Inic.</label>
          <input id="init-${x(d.ref)}" style="width:4rem;min-height:36px;padding:.3rem" type="number" data-initval="${d.ref}" value="${d.iniciativa}" />
          <span class="muted">CA ${d.r.ca??"—"}</span>
          ${d.r.tipo==="npc"?`<input style="width:4.5rem;min-height:36px;padding:.3rem" type="number" min="0" data-npchp="${d.ref.slice(4)}" value="${d.r.pv}" /><span class="muted">/${d.r.pvMax}</span>`:`<span class="muted">${d.r.pv}/${d.r.pvMax} PV</span>`}
          <button class="btn small danger" data-rminit="${d.ref}" title="Remover">✕</button>
        </div></div>`).join(""):'<p class="empty-note">Nenhum combatente na iniciativa ainda.</p>'}
    </div>
    <div class="card stack">
      <h3>Adicionar à iniciativa</h3>
      ${l.length?l.map(d=>`<div class="row" style="justify-content:space-between">
        <span>${d.tipo==="npc"?"🎭":"🧑"} ${u(d.nome)}</span>
        <div class="row"><input style="width:4rem;min-height:36px;padding:.3rem" type="number" placeholder="d20" id="add-${x(d.ref)}" />
        <button class="btn small" data-roll="${d.ref}">🎲</button>
        <button class="btn small primary" data-addinit="${d.ref}">Adicionar</button></div></div>`).join(""):'<p class="empty-note">Todos os jogadores e NPCs de combate já estão na lista. Crie mais NPCs na aba NPCs.</p>'}
    </div>
  </div>`}function va(e){const{S:a,app:i,render:n}=e,t=()=>a.combat||{ordem:[],turno:0,rodada:1},o=r=>e.saveCombat({...t(),...r}),l=r=>r.ref.startsWith("pc:")?a.chars.some(m=>m.id===r.ref.slice(3)):a.npcs.some(m=>m.id===r.ref.slice(4));i.querySelectorAll("[data-roll]").forEach(r=>r.onclick=()=>{const m=document.getElementById("add-"+x(r.dataset.roll));m&&(m.value=la())}),i.querySelectorAll("[data-addinit]").forEach(r=>r.onclick=()=>{const m=r.dataset.addinit,d=document.getElementById("add-"+x(m)),p=Number(d==null?void 0:d.value);if(!p&&p!==0)return b("Digite ou role a iniciativa.");const c=t(),f=!c.turnoRef&&(c.turno||0)>0?{turnoRef:k(c,l)}:{};o({ordem:[...c.ordem||[],{ref:m,iniciativa:p}],...f})}),i.querySelectorAll("[data-rminit]").forEach(r=>r.onclick=()=>{o(oa(t(),r.dataset.rminit,l))}),i.querySelectorAll("[data-initval]").forEach(r=>r.onchange=()=>{o(na(t(),r.dataset.initval,Number(r.value)||0,l))}),i.querySelectorAll("[data-npchp]").forEach(r=>r.onchange=()=>{e.updateNpc(r.dataset.npchp,{pvAtual:Math.max(0,Number(r.value)||0)})}),v("#c-prev")&&(v("#c-prev").onclick=()=>o(R(t(),-1,l))),v("#c-next")&&(v("#c-next").onclick=()=>o(R(t(),1,l))),v("#c-end")&&(v("#c-end").onclick=()=>{confirm("Encerrar o combate e limpar a iniciativa?")&&o({ordem:[],turno:0,turnoRef:null,rodada:1})})}
const __COIN={pc:["PC",1],pp:["PP",10],pe:["PE",50],po:["PO",100],pl:["PL",1000]};
const __lib=a=>(a.itemLib&&a.itemLib.itens)||[];
const __pr=p=>`${Number(p.preco)||0} ${(__COIN[p.moeda]||__COIN.po)[0]}`;
const __libOpts=a=>`<option value="">Item da sua lista…</option>`+__lib(a).map(i=>`<option value="${i.id}">${u(i.nome)}</option>`).join("");
const __coinOpts=(sel,withItem)=>(withItem?`<option value="">Item</option>`:"")+Object.entries(__COIN).map(([k,[n]])=>`<option value="${k}" ${k===sel?"selected":""}>${n}</option>`).join("");
const __players=a=>a.chars.length?a.chars.map(c=>`<option value="${c.id}">${u(c.name)}</option>`).join(""):'<option value="">Nenhum jogador na mesa</option>';
function __pay(c,kind,cost,msg){
  const k=__COIN[kind]?kind:"po",need=cost/__COIN[k][1];
  if(Number.isInteger(need)&&c[k]>=need)return{...c,[k]:c[k]-need};
  const total=Object.entries(c).reduce((s,[m,n])=>s+(Number(n)||0)*__COIN[m][1],0);
  if(total<cost)throw new Error(msg);
  let rest=total-cost;const out={pc:0,pp:0,pe:0,po:0,pl:0};
  for(const m of["pl","po","pp","pc"]){out[m]=Math.floor(rest/__COIN[m][1]);rest-=out[m]*__COIN[m][1]}
  return out}
function __drops(t,a){
  const dr=t.drops||[],res=(a.dropRes||{})[t.id];
  return`<div class="stack" style="border-top:1px solid var(--line);padding-top:.6rem;gap:.5rem"><b>💀 Drops</b>
   ${dr.length?dr.map(d=>`<div class="row" style="justify-content:space-between;gap:.4rem"><span>${d.moeda?"💰 ":""}${u(d.nome)} ×${d.qtd} <small class="muted">${d.chance}%</small></span><button class="btn small danger" data-deldrop="${t.id}" data-did="${d.id}" aria-label="Remover drop">🗑</button></div>`).join(""):'<p class="empty-note" style="margin:0">Nenhum drop definido.</p>'}
   <div class="row" style="gap:.4rem;flex-wrap:nowrap"><select id="dr-sel-${t.id}" class="grow" style="width:auto;min-width:0">${__libOpts(a)}</select><input id="dr-nome-${t.id}" class="grow" style="width:auto;min-width:0" placeholder="ou nome livre" /></div>
   <div class="row" style="gap:.4rem;align-items:end;flex-wrap:wrap">
     <div><label>Moeda</label><select id="dr-coin-${t.id}">${__coinOpts("",!0)}</select></div>
     <div><label>Qtd.</label><input id="dr-qtd-${t.id}" type="number" min="1" value="1" style="width:4.5rem" /></div>
     <div><label>Chance %</label><input id="dr-ch-${t.id}" type="number" min="1" max="100" value="100" style="width:5rem" /></div>
     <button class="btn small primary" data-adddrop="${t.id}">+ Drop</button></div>
   <button class="btn" data-rolldrop="${t.id}" ${dr.length?"":"disabled"}>🎲 Rolar drops</button>
   ${res?`<div class="stack" style="gap:.4rem"><b>Resultado</b>${res.length?res.map(d=>`<div>• ${d.moeda?"💰 ":""}${u(d.nome)} ×${d.qtd}</div>`).join(""):'<p class="empty-note" style="margin:0">Nada caiu desta vez.</p>'}
     ${res.length?`<div class="row" style="gap:.4rem;align-items:end"><div class="grow"><label for="dr-to-${t.id}">Entregar para</label><select id="dr-to-${t.id}">${__players(a)}</select></div><button class="btn small primary" data-givedrops="${t.id}">Entregar tudo</button></div>`:""}</div>`:""}
  </div>`}
function __shop(t,a){
  const lj=t.loja||[];
  return`<div class="stack" style="border-top:1px solid var(--line);padding-top:.6rem;gap:.5rem"><b>🛒 Loja</b>
   <div class="row" style="gap:.6rem;align-items:end"><div class="grow"><label for="sell-to-${t.id}">Cliente</label><select id="sell-to-${t.id}">${__players(a)}</select></div>
     <label class="chk" style="display:flex;gap:.4rem;align-items:center;padding-bottom:.6rem;white-space:nowrap"><input type="checkbox" id="sell-charge-${t.id}" style="width:1.2rem;height:1.2rem" ${a.shopNoCharge?"":"checked"}> Cobrar moedas</label></div>
   ${lj.length?lj.map(p=>`<div class="stack" style="gap:.3rem;padding:.5rem 0;border-bottom:1px solid var(--line)">
     <div class="row" style="justify-content:space-between;gap:.4rem"><span><b>${u(p.nome)}</b> <small class="muted">${__pr(p)} · ${p.estoque==null?"estoque ∞":"estoque "+p.estoque}</small></span><button class="btn small danger" data-delshop="${t.id}" data-sid="${p.id}" aria-label="Remover da loja">🗑</button></div>
     ${p.descricao?`<small class="muted">${u(p.descricao)}</small>`:""}
     <div class="row" style="gap:.4rem;align-items:end"><div><label>Qtd.</label><input id="sell-q-${p.id}" type="number" min="1" value="1" style="width:4.5rem" /></div><button class="btn small primary" data-sell="${t.id}" data-sid="${p.id}" ${p.estoque===0?"disabled":""}>${p.estoque===0?"Esgotado":"Vender"}</button></div></div>`).join(""):'<p class="empty-note" style="margin:0">Loja vazia. Adicione itens abaixo.</p>'}
   <b style="font-size:.9rem">Adicionar à loja</b>
   <div class="row" style="gap:.4rem;flex-wrap:nowrap"><select id="sh-sel-${t.id}" class="grow" style="width:auto;min-width:0">${__libOpts(a)}</select><input id="sh-nome-${t.id}" class="grow" style="width:auto;min-width:0" placeholder="ou nome livre" /></div>
   <div class="row" style="gap:.4rem;align-items:end;flex-wrap:wrap">
     <div><label>Preço</label><input id="sh-preco-${t.id}" type="number" min="0" step="any" value="1" style="width:5rem" /></div>
     <div><label>Moeda</label><select id="sh-coin-${t.id}">${__coinOpts("po",!1)}</select></div>
     <div><label>Estoque</label><input id="sh-est-${t.id}" type="number" min="0" placeholder="∞" style="width:4.5rem" /></div>
     <button class="btn small primary" data-addshop="${t.id}">+ Item</button></div></div>`}
function __npcExtras(e){
  const{S:a,app:i,render:n}=e;a.dropRes=a.dropRes||{};
  const npc=id=>a.npcs.find(x=>x.id===id),lib=id=>__lib(a).find(x=>x.id===id),err=x=>b(x.message);
  i.querySelectorAll("[data-adddrop]").forEach(btn=>btn.onclick=()=>{
    const id=btn.dataset.adddrop,t=npc(id);if(!t)return;
    const coin=v("#dr-coin-"+id).value,li=lib(v("#dr-sel-"+id).value),nome=coin?`Moedas (${__COIN[coin][0]})`:(li?li.nome:v("#dr-nome-"+id).value.trim());
    if(!nome)return b("Escolha um item da lista ou digite um nome.");
    const qtd=Math.max(1,Math.floor(Number(v("#dr-qtd-"+id).value)||1)),chance=Math.min(100,Math.max(1,Math.floor(Number(v("#dr-ch-"+id).value)||100)));
    const d={id:S(),nome,qtd,chance,...(coin?{moeda:coin}:{}),...(!coin&&li?{peso:li.peso||"",descricao:li.descricao||""}:{})};
    e.updateNpc(id,{drops:[...(t.drops||[]),d]}).catch(err)});
  i.querySelectorAll("[data-deldrop]").forEach(btn=>btn.onclick=()=>{const t=npc(btn.dataset.deldrop);t&&e.updateNpc(t.id,{drops:(t.drops||[]).filter(d=>d.id!==btn.dataset.did)}).catch(err)});
  i.querySelectorAll("[data-rolldrop]").forEach(btn=>btn.onclick=()=>{const t=npc(btn.dataset.rolldrop);if(!t)return;a.dropRes[t.id]=(t.drops||[]).filter(d=>Math.random()*100<d.chance);n()});
  i.querySelectorAll("[data-givedrops]").forEach(btn=>btn.onclick=async()=>{
    const id=btn.dataset.givedrops,to=v("#dr-to-"+id).value;if(!to)return b("Escolha um jogador na mesa.");
    const res=a.dropRes[id]||[],pl=a.chars.find(c=>c.id===to);
    try{await a.be.mutateCharacter(to,y=>{const coins={pc:0,pp:0,pe:0,po:0,pl:0,...(y.coins||{})},itens=[];
      for(const d of res)d.moeda?coins[d.moeda]=(Number(coins[d.moeda])||0)+d.qtd:itens.push({uid:"mestre-"+S(),itemId:null,nome:d.nome,qtd:d.qtd,peso:d.peso||"0 kg",equipado:!1,sintonizado:!1,notas:d.descricao||""});
      return{inventory:[...(y.inventory||[]),...itens],coins}});
      delete a.dropRes[id];n();b(`Drops entregues para ${pl.name}.`)}catch(x){err(x)}});
  i.querySelectorAll("[data-addshop]").forEach(btn=>btn.onclick=()=>{
    const id=btn.dataset.addshop,t=npc(id);if(!t)return;
    const li=lib(v("#sh-sel-"+id).value),nome=li?li.nome:v("#sh-nome-"+id).value.trim();if(!nome)return b("Escolha um item da lista ou digite um nome.");
    const preco=Math.max(0,Number(v("#sh-preco-"+id).value)||0),est=v("#sh-est-"+id).value.trim();
    const p={id:S(),nome,preco,moeda:v("#sh-coin-"+id).value,estoque:est===""?null:Math.max(0,Math.floor(Number(est)||0)),peso:li?li.peso||"":"",descricao:li?li.descricao||"":""};
    e.updateNpc(id,{loja:[...(t.loja||[]),p]}).catch(err)});
  i.querySelectorAll("[data-delshop]").forEach(btn=>btn.onclick=()=>{const t=npc(btn.dataset.delshop);t&&e.updateNpc(t.id,{loja:(t.loja||[]).filter(p=>p.id!==btn.dataset.sid)}).catch(err)});
  i.querySelectorAll('[id^="sell-charge-"]').forEach(c=>c.onchange=()=>{a.shopNoCharge=!c.checked});
  i.querySelectorAll("[data-sell]").forEach(btn=>btn.onclick=async()=>{
    const id=btn.dataset.sell,t=npc(id),p=t&&(t.loja||[]).find(x=>x.id===btn.dataset.sid);if(!p)return;
    const to=v("#sell-to-"+id).value;if(!to)return b("Escolha um cliente na mesa.");
    const q=Math.max(1,Math.floor(Number(v("#sell-q-"+p.id).value)||1));
    if(p.estoque!=null&&q>p.estoque)return b(`Só há ${p.estoque} em estoque.`);
    const cobrar=v("#sell-charge-"+id).checked,moeda=__COIN[p.moeda]?p.moeda:"po",cost=Math.round((Number(p.preco)||0)*__COIN[moeda][1]*q),pl=a.chars.find(c=>c.id===to),total=`${+((Number(p.preco)||0)*q).toFixed(2)} ${__COIN[moeda][0]}`;
    try{await a.be.mutateCharacter(to,y=>{let coins={pc:0,pp:0,pe:0,po:0,pl:0,...(y.coins||{})};
      if(cobrar&&cost>0)coins=__pay(coins,moeda,cost,`${pl.name} não tem moedas suficientes (${total}).`);
      return{inventory:[...(y.inventory||[]),{uid:"loja-"+S(),itemId:null,nome:p.nome,qtd:q,peso:p.peso||"0 kg",equipado:!1,sintonizado:!1,notas:p.descricao||"",custo:__pr(p)}],coins}});
      await e.updateNpc(id,{loja:(t.loja||[]).map(x=>x.id===p.id&&x.estoque!=null?{...x,estoque:x.estoque-q}:x)});
      b(`${q}× ${p.nome} vendido para ${pl.name}${cobrar&&cost>0?` por ${total}`:""}.`)}catch(x){err(x)}})}
function ba(e){const{S:a}=e,i=t=>a.npcs.filter(o=>o.tipo===t),n=t=>`<details class="entry" data-k="npc-${t.id}" ${a.openNpc.has(t.id)?"open":""}>
    <summary><span class="t">${t.tipo==="combate"?"⚔️":t.tipo==="vendedor"?"🛒":"📖"} ${u(t.nome)}</span>
      <button class="btn small danger addbtn" data-delnpc="${t.id}" title="Excluir">🗑</button></summary>
    <div class="body stack">
      <div><label>Nome</label><input data-npc-f="nome" data-id="${t.id}" value="${u(t.nome)}" /></div>
      <div><label>Tipo</label><select data-npc-f="tipo" data-id="${t.id}">
        <option value="historia" ${t.tipo==="historia"?"selected":""}>História</option>
        <option value="combate" ${t.tipo==="combate"?"selected":""}>Combate</option>
        <option value="vendedor" ${t.tipo==="vendedor"?"selected":""}>Vendedor</option></select></div>
      ${t.tipo==="combate"?`<div class="row">
        <div class="grow"><label>CA</label><input type="number" data-npc-f="ca" data-id="${t.id}" value="${t.ca??""}" /></div>
        <div class="grow"><label>PV máx.</label><input type="number" data-npc-f="pvMax" data-id="${t.id}" value="${t.pvMax??""}" /></div>
        <div class="grow"><label>PV atual</label><input type="number" data-npc-f="pvAtual" data-id="${t.id}" value="${t.pvAtual??""}" /></div>
        <div class="grow"><label>Bônus inic.</label><input type="number" data-npc-f="iniciativaBonus" data-id="${t.id}" value="${t.iniciativaBonus??""}" /></div>
      </div>`:""}
      <div><label>${t.tipo==="combate"?"Ações / notas de combate":"Descrição / anotações"}</label>
        <textarea rows="4" data-npc-f="descricao" data-id="${t.id}">${u(t.descricao||"")}</textarea></div>
      ${t.tipo==="combate"?__drops(t,a):t.tipo==="vendedor"?__shop(t,a):""}
    </div></details>`;return`<div class="stack">
    <form class="card stack" id="npcnew"><h2>Novo NPC</h2>
      <div class="row">
        <div class="grow"><label for="npc-nome">Nome</label><input id="npc-nome" required maxlength="60" placeholder="Kaelen, o Ferreiro" /></div>
        <div><label for="npc-tipo">Tipo</label><select id="npc-tipo"><option value="historia">História</option><option value="combate">Combate</option><option value="vendedor">Vendedor</option></select></div>
      </div>
      <button class="btn primary">Criar NPC</button></form>
    <div class="card stack"><h2>NPCs de história</h2>${i("historia").length?i("historia").map(n).join(""):'<p class="empty-note">Nenhum NPC de história ainda.</p>'}</div>
    <div class="card stack"><h2>🛒 Vendedores</h2>${i("vendedor").length?i("vendedor").map(n).join(""):'<p class="empty-note">Nenhum vendedor ainda. Crie um NPC do tipo Vendedor.</p>'}</div>
    <div class="card stack"><h2>NPCs de combate</h2>${i("combate").length?i("combate").map(n).join(""):'<p class="empty-note">Nenhum NPC de combate ainda.</p>'}</div>
  </div>`}function fa(e){const{S:a,app:i,render:n}=e;__npcExtras(e);v("#npcnew").onsubmit=async t=>{t.preventDefault();const o=v("#npc-nome").value.trim();if(!o)return;const l=v("#npc-tipo").value;try{await e.createNpc({nome:o,tipo:l,ca:null,pvMax:null,pvAtual:null,iniciativaBonus:0,descricao:""}),b("NPC criado.")}catch(r){b(r.message)}},i.querySelectorAll('details.entry[data-k^="npc-"]').forEach(t=>t.ontoggle=()=>{const o=t.dataset.k.slice(4);t.open?a.openNpc.add(o):a.openNpc.delete(o)}),i.querySelectorAll("summary .addbtn").forEach(t=>t.addEventListener("click",o=>o.preventDefault())),i.querySelectorAll("[data-delnpc]").forEach(t=>t.onclick=()=>{confirm("Excluir este NPC?")&&e.deleteNpc(t.dataset.delnpc).catch(o=>b(o.message))}),i.querySelectorAll("[data-npc-f]").forEach(t=>{const o=()=>{const l=t.dataset.npcF,r=t.dataset.id;let m=t.value;["ca","pvMax","pvAtual","iniciativaBonus"].includes(l)&&(m=m===""?null:Number(m)),e.updateNpc(r,{[l]:m}).catch(d=>b(d.message))};t.tagName==="SELECT"?t.onchange=()=>{o(),n()}:t.tagName==="TEXTAREA"?t.oninput=()=>L("npc-"+t.dataset.id+"-"+t.dataset.npcF,o,700):t.onchange=o})}
const __SESS_T=[["abertura","Abertura"],["cena","Cena principal"],["combate","Combate"],["npc","NPCs e diálogos"],["exploracao","Exploração"],["fechamento","Fechamento"]];
function __sessData(e){const d=(e.S.sessao)||{};return{titulo:d.titulo||"",data:d.data||"",objetivo:d.objetivo||"",blocos:d.blocos||[],pendencias:d.pendencias||[],recompensas:d.recompensas||"",proxima:d.proxima||""}}
function __sessaoHTML(e){
  const d=__sessData(e),done=d.blocos.filter(b=>b.feito).length,tot=d.blocos.length;
  const pend=d.pendencias.filter(p=>!p.feito).length;
  return `<div class="card stack">
    <div class="sectiontitle"><h2 style="margin:0">Planejamento da sessão</h2><span class="lvl-badge" id="ss-prog">${done}/${tot} feitos</span></div>
    <p class="muted" style="margin:0;font-size:.85rem">Organize a sessão antes de jogar. Só você vê esta aba. Salva automaticamente.</p>
    <div style="display:grid;grid-template-columns:1fr 9.5rem;gap:.5rem">
      <div><label for="ss-titulo">Título da sessão</label><input id="ss-titulo" value="${u(d.titulo)}" placeholder="Ex.: Sessão 5 — A emboscada na mina" /></div>
      <div><label for="ss-data">Data</label><input id="ss-data" type="date" value="${u(d.data)}" /></div>
    </div>
    <div><label for="ss-obj">Objetivo principal</label><textarea id="ss-obj" rows="2" placeholder="O que o grupo precisa conseguir nesta sessão?">${u(d.objetivo)}</textarea></div>
  </div>
  <div class="card stack">
    <h2 style="margin:0">Roteiro</h2>
    ${d.blocos.length?d.blocos.map((b,i)=>`<div class="row" style="gap:.4rem;align-items:start;border-bottom:1px solid var(--line);padding:.5rem 0">
      <input type="checkbox" data-ssfeito="${i}" ${b.feito?"checked":""} aria-label="Concluído" style="width:1.2rem;height:1.2rem;margin-top:.5rem" />
      <div class="grow stack" style="gap:.3rem">
        <div class="row" style="gap:.4rem;flex-wrap:nowrap"><select data-ssTipo="${i}" style="width:auto">${__SESS_T.map(([k,n])=>`<option value="${k}" ${b.tipo===k?"selected":""}>${n}</option>`).join("")}</select>
          <input data-ssnome="${i}" class="grow" value="${u(b.nome)}" placeholder="Título do bloco" style="width:auto;min-width:0" /></div>
        <textarea data-sstxt="${i}" rows="2" placeholder="Cenas, perguntas, gatilhos, o que acontece se…">${u(b.texto)}</textarea>
        <div class="row" style="gap:.4rem"><button class="btn small" data-ssup="${i}" aria-label="Subir">▲</button><button class="btn small" data-ssdown="${i}" aria-label="Descer">▼</button><button class="btn small danger" data-ssdel="${i}">Remover</button></div>
      </div></div>`).join(""):'<p class="empty-note" style="margin:0">Nenhum bloco ainda. Adicione a abertura, as cenas e o fechamento.</p>'}
    <div class="row" style="gap:.4rem;flex-wrap:nowrap"><select id="ss-novo-tipo" style="width:auto">${__SESS_T.map(([k,n])=>`<option value="${k}">${n}</option>`).join("")}</select><button class="btn primary" id="ss-add">+ Bloco</button></div>
  </div>
  <div class="card stack">
    <h2 style="margin:0">Pendências e lembretes</h2>
    ${d.pendencias.length?d.pendencias.map((p,i)=>`<div class="row" style="gap:.4rem;border-bottom:1px solid var(--line);padding:.35rem 0">
      <input type="checkbox" data-sppend="${i}" ${p.feito?"checked":""} aria-label="Resolvido" style="width:1.2rem;height:1.2rem" />
      <span class="grow" style="${p.feito?"text-decoration:line-through;opacity:.6":""}">${u(p.texto)}</span>
      <button class="btn small danger" data-sppdel="${i}" aria-label="Remover">✕</button></div>`).join(""):'<p class="empty-note" style="margin:0">Nenhuma pendência. Ex.: "Confirmar se o Kaelen aceitou a proposta".</p>'}
    <div class="row" style="gap:.4rem;flex-wrap:nowrap"><input id="ss-pend" class="grow" style="width:auto;min-width:0" placeholder="Nova pendência" /><button class="btn small primary" id="ss-padd">+</button></div>
  </div>
  <div class="card stack">
    <h2 style="margin:0">Fechamento</h2>
    <div><label for="ss-rec">Recompensas planejadas</label><textarea id="ss-rec" rows="2" placeholder="Itens, moedas, XP">${u(d.recompensas)}</textarea></div>
    <div><label for="ss-prox">Gancho para a próxima sessão</label><textarea id="ss-prox" rows="2">${u(d.proxima)}</textarea></div>
  </div>`;
}
function __sessaoBind(e){
  const a=e.S,save=patch=>{const cur=__sessData(e);const next={...cur,...patch};a.sessao=next;return e.saveDmDoc("sessao",next).catch(()=>{})};
  const d=()=>__sessData(e),setF=(id,key)=>{const el=v("#"+id);el&&(el.oninput=()=>{L("ss-"+key,()=>save({[key]:el.value}),600)})};
  setF("ss-titulo","titulo");setF("ss-obj","objetivo");setF("ss-rec","recompensas");setF("ss-prox","proxima");
  const dt=v("#ss-data");dt&&(dt.onchange=()=>save({data:dt.value}));
  const blocos=()=>d().blocos.map(x=>({...x}));
  v("#ss-add")&&(v("#ss-add").onclick=()=>{const tipo=v("#ss-novo-tipo").value;save({blocos:[...blocos(),{id:S(),tipo,nome:"",texto:"",feito:false}]}).then(()=>e.render?.())});
  e.app.querySelectorAll("[data-ssfeito]").forEach(c=>c.onchange=()=>{const b=blocos();b[+c.dataset.ssfeito].feito=c.checked;save({blocos:b})});
  e.app.querySelectorAll("[data-ssnome]").forEach(c=>{c.oninput=()=>{const b=blocos();b[+c.dataset.ssnome].nome=c.value;L("ssb",()=>save({blocos:b}),600)}});
  e.app.querySelectorAll("[data-sstxt]").forEach(c=>{c.oninput=()=>{const b=blocos();b[+c.dataset.sstxt].texto=c.value;L("ssb",()=>save({blocos:b}),600)}});
  e.app.querySelectorAll("[data-ssTipo]").forEach(c=>c.onchange=()=>{const b=blocos();b[+c.getAttribute("data-sstipo")].tipo=c.value;save({blocos:b})});
  const mov=(i,j)=>{const b=blocos();if(j<0||j>=b.length)return;[b[i],b[j]]=[b[j],b[i]];save({blocos:b}).then(()=>e.render?.())};
  e.app.querySelectorAll("[data-ssup]").forEach(c=>c.onclick=()=>mov(+c.dataset.ssup,+c.dataset.ssup-1));
  e.app.querySelectorAll("[data-ssdown]").forEach(c=>c.onclick=()=>mov(+c.dataset.ssdown,+c.dataset.ssdown+1));
  e.app.querySelectorAll("[data-ssdel]").forEach(c=>c.onclick=()=>{if(!confirm("Remover este bloco?"))return;save({blocos:blocos().filter((_,i)=>i!==+c.dataset.ssdel)}).then(()=>e.render?.())});
  v("#ss-padd")&&(v("#ss-padd").onclick=()=>{const t=v("#ss-pend").value.trim();if(!t)return;save({pendencias:[...d().pendencias,{id:S(),texto:t,feito:false}]}).then(()=>e.render?.())});
  e.app.querySelectorAll("[data-sppend]").forEach(c=>c.onchange=()=>{const p=d().pendencias.map(x=>({...x}));p[+c.dataset.sppend].feito=c.checked;save({pendencias:p})});
  e.app.querySelectorAll("[data-sppdel]").forEach(c=>c.onclick=()=>save({pendencias:d().pendencias.filter((_,i)=>i!==+c.dataset.sppdel)}).then(()=>e.render?.()));
}
function ha(e){var i;const a=((i=e.S.story)==null?void 0:i.texto)||"";return`<div class="card stack">
    <h2>Anotações da campanha</h2>
    <p class="muted" style="margin:0">Escreva a história, resumos de sessão e lembretes. Só você vê esta aba.</p>
    <textarea id="story-txt" rows="18" placeholder="Sessão 1 — os aventureiros chegam a Vale Sombrio...">${u(a)}</textarea>
    <p class="muted" id="story-status" style="margin:0;font-size:.82rem">Salva automaticamente.</p>
  </div>`}function ga(e){const a=v("#story-txt");a.oninput=()=>{v("#story-status").textContent="Salvando…",L("story",()=>e.saveDmDoc("notas",{texto:a.value}).then(()=>{const i=v("#story-status");i&&(i.textContent="Salvo.")}),700)}}const w=e=>String(e||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""),$a=["Armas","Armaduras","Recipientes","Luz e Fogo","Comida e Bebida","Ferramentas de Ofício","Kits e Instrumentos","Pacotes de Aventureiro","Poções","Itens Mágicos"];function ya(e){var d;const{S:a}=e,i=((d=a.itemLib)==null?void 0:d.itens)||[],n=p=>`<details class="entry" data-k="item-${p.id}" ${a.openNpc.has("i"+p.id)?"open":""}>
    <summary><span class="t">🎁 ${u(p.nome)}</span><span class="muted lvl-badge">${u(p.peso||"")}</span>
      <button class="btn small danger addbtn" data-delitem="${p.id}" title="Excluir">🗑</button></summary>
    <div class="body stack">
      ${p.descricao?`<p style="margin:0;white-space:pre-wrap">${u(p.descricao)}</p>`:""}${`<details class="entry" style="margin:0"><summary><span class="t">✏️ Editar item</span></summary><div class="body stack"><div><label for="ei-nome-${p.id}">Nome</label><input id="ei-nome-${p.id}" value="${u(p.nome)}" /></div><div><label for="ei-peso-${p.id}">Peso</label><input id="ei-peso-${p.id}" value="${u(p.peso||"")}" placeholder="Ex.: 0,5 kg" /></div><div><label for="ei-desc-${p.id}">Descrição</label><textarea id="ei-desc-${p.id}" rows="4">${u(p.descricao||"")}</textarea></div><button class="btn primary" data-saveitem="${p.id}">Salvar alterações</button></div></details>`}
      <div class="row">
        <div class="grow"><label for="give-p-${p.id}">Dar para</label>
          <select id="give-p-${p.id}">${a.chars.length?a.chars.map(c=>`<option value="${c.id}">${u(c.name)}</option>`).join(""):'<option value="">Nenhum jogador na mesa</option>'}</select></div>
        <div><label for="give-q-${p.id}">Qtd.</label><input id="give-q-${p.id}" type="number" min="1" value="1" style="width:4.5rem" /></div>
        <button class="btn small primary addbtn" data-give="${p.id}" style="align-self:end">Entregar</button>
      </div>
    </div></details>`,t=z(a.comunsQ||""),o=a.comunsCat||"all",l=(a.itensComuns||[]).filter(p=>(o==="all"||p.categoria===o)&&(!t||z(p.nome).includes(t))),r=new Set(i.map(p=>w(p.nome))),m=p=>{const c=r.has(w(p.nome));return`<div class="libitem">
      <div class="info"><span>${u(p.nome)}</span>
        <small>${[p.categoria,p.peso,p.preco].filter(Boolean).join(" · ")}${p.descricao?" — "+u(p.descricao):""}</small></div>
      <button class="btn small ${c?"":"primary"}" data-addcommon="${w(p.nome)}" ${c?'disabled title="Já está na sua lista"':""}>${c?"✓":"+"}</button>
    </div>`};return`<div class="stack">
    <form class="card stack" id="itemnew"><h2>Criar item</h2>
      <div><label for="it-nome">Nome</label><input id="it-nome" required maxlength="60" placeholder="Amuleto da Maré Calma" /></div>
      <div class="row">
        <div class="grow"><label for="it-peso">Peso</label><input id="it-peso" placeholder="0,2 kg" /></div>
      </div>
      <div><label for="it-desc">Descrição</label><textarea id="it-desc" rows="3" placeholder="O que o item faz, raridade, propriedades..."></textarea></div>
      <button class="btn primary">Criar item</button></form>
    <div class="card stack"><h2>Itens do Mestre</h2>${i.length?i.map(n).join(""):'<p class="empty-note">Nenhum item criado ainda. Itens do compêndio (armas, armaduras...) os jogadores já podem adicionar sozinhos pela biblioteca do Grimório.</p>'}</div>
    <div class="card stack">
      <div class="sectiontitle"><h2 style="margin:0">📋 Itens comuns</h2><span class="muted lvl-badge">Escudo do Mestre — clique + para adicionar à sua lista</span></div>
      <input id="comuns-q" placeholder="Buscar (mochila, tocha, pacote...)" value="${u(a.comunsQ||"")}" />
      <div class="filters">
        <button aria-pressed="${o==="all"}" data-comuns-cat="all">Todas</button>
        ${$a.map(p=>`<button aria-pressed="${o===p}" data-comuns-cat="${u(p)}">${u(p)}</button>`).join("")}
      </div>
      ${l.length?l.map(m).join(""):'<p class="empty-note">Nenhum item comum encontrado com esse filtro.</p>'}
    </div>
  </div>`}function wa(e){const{S:a,app:i,render:n}=e;v("#itemnew").onsubmit=async t=>{var m;t.preventDefault();const o=v("#it-nome").value.trim();if(!o)return;const l={id:S(),nome:o,peso:v("#it-peso").value.trim(),descricao:v("#it-desc").value.trim()},r=[...((m=a.itemLib)==null?void 0:m.itens)||[],l];try{await e.saveDmDoc("itens",{itens:r}),b("Item criado.")}catch(d){b(d.message)}},v("#comuns-q").oninput=()=>{a.comunsQ=v("#comuns-q").value,L("comuns-q",n,300)},i.querySelectorAll("[data-comuns-cat]").forEach(t=>t.onclick=()=>{a.comunsCat=t.dataset.comunsCat,n()}),i.querySelectorAll("[data-addcommon]").forEach(t=>t.onclick=async()=>{var d,p;const o=(a.itensComuns||[]).find(c=>w(c.nome)===t.dataset.addcommon);if(!o||(((d=a.itemLib)==null?void 0:d.itens)||[]).some(c=>w(c.nome)===w(o.nome)))return;const l=[o.preco?`Preço de referência: ${o.preco}.`:"",o.descricao||""].filter(Boolean).join(" "),r={id:S(),nome:o.nome,peso:o.peso||"",descricao:l},m=[...((p=a.itemLib)==null?void 0:p.itens)||[],r];try{await e.saveDmDoc("itens",{itens:m}),b(`"${o.nome}" adicionado à sua lista.`)}catch(c){b(c.message)}}),i.querySelectorAll("summary .addbtn").forEach(t=>t.addEventListener("click",o=>o.preventDefault())),i.querySelectorAll("[data-saveitem]").forEach(t=>t.onclick=()=>{const id=t.dataset.saveitem,nome=v("#ei-nome-"+id).value.trim();if(!nome)return b("Dê um nome ao item.");const lista=((a.itemLib||{}).itens)||[],novo=lista.map(r=>r.id===id?{...r,nome,peso:v("#ei-peso-"+id).value.trim(),descricao:v("#ei-desc-"+id).value.trim()}:r);e.saveDmDoc("itens",{itens:novo}).then(()=>b("Item atualizado.")).catch(r=>b(r.message))}),i.querySelectorAll("[data-delitem]").forEach(t=>t.onclick=()=>{var l;const o=(((l=a.itemLib)==null?void 0:l.itens)||[]).filter(r=>r.id!==t.dataset.delitem);e.saveDmDoc("itens",{itens:o}).catch(r=>b(r.message))}),i.querySelectorAll("[data-give]").forEach(t=>t.onclick=async()=>{var f;const o=(((f=a.itemLib)==null?void 0:f.itens)||[]).find(y=>y.id===t.dataset.give),l=document.getElementById("give-p-"+o.id),r=document.getElementById("give-q-"+o.id),m=l==null?void 0:l.value;if(!m)return b("Escolha um jogador na mesa.");const d=Math.max(1,Number(r==null?void 0:r.value)||1),p=a.chars.find(y=>y.id===m),c={uid:"mestre-"+S(),itemId:null,nome:o.nome,qtd:d,peso:o.peso||"0 kg",equipado:!1,sintonizado:!1,notas:o.descricao||""};try{await a.be.mutateCharacter(m,y=>({inventory:[...y.inventory||[],c]})),b(`${o.nome} entregue para ${p.name}.`)}catch(y){b(y.message)}})}const O=["Tensão","Batalha","Taverna","Livre"];function Ca(e){var l;const{S:a}=e,i=((l=a.music)==null?void 0:l.faixas)||[],n=[...new Set(i.map(r=>r.categoria||"Livre"))],t=[...O.filter(r=>n.includes(r)),...n.filter(r=>!O.includes(r))],o=a.nowPlaying;return`<div class="stack">
    <div class="card stack">
      <h2>🎵 Tocando agora</h2>
      ${o?`<div class="row" style="justify-content:space-between">
        <div><b>${u(o.nome)}</b><div class="muted" style="font-size:.85rem">${u(o.categoria||"")} · o player fica fixo no canto da tela, em qualquer aba</div></div>
        <button class="btn small danger" id="m-stop">Parar</button>
      </div>`:'<p class="empty-note">Nada tocando. Escolha uma faixa na lista abaixo.</p>'}
    </div>
    <form class="card stack" id="musnew"><h2>Adicionar música</h2>
      <div><label for="mus-nome">Nome</label><input id="mus-nome" required maxlength="60" placeholder="Combate — orquestra épica" /></div>
      <div><label for="mus-cat">Categoria</label><input id="mus-cat" list="mus-cats" placeholder="Livre" />
        <datalist id="mus-cats"><option value="Tensão"><option value="Batalha"><option value="Taverna"><option value="Livre"></datalist></div>
      <div><label for="mus-url">Link (YouTube, Spotify ou áudio direto .mp3/.ogg)</label><input id="mus-url" required placeholder="https://www.youtube.com/watch?v=..." /></div>
      <button class="btn primary">Adicionar</button></form>
    ${t.length?t.map(r=>`<div class="card stack"><h2>${u(r)}</h2>
      ${i.filter(m=>(m.categoria||"Livre")===r).map(m=>`<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:.4rem 0">
        <span>${{youtube:"📺",spotify:"🟢",audio:"🎧",link:"🔗"}[m.tipo]||"🎵"} ${u(m.nome)}</span>
        <div class="row"><button class="btn small primary" data-play="${m.id}">▶</button><button class="btn small danger" data-delmus="${m.id}">🗑</button></div>
      </div>`).join("")}
    </div>`).join(""):'<div class="card"><p class="empty-note">Nenhuma música ainda. Cole um link do YouTube (ex.: "tavern ambience 1 hour"), do Spotify ou um .mp3 direto.</p></div>'}
  </div>`}function xa(e){const{S:a,app:i,render:n}=e;v("#musnew").onsubmit=async t=>{var p;t.preventDefault();const o=v("#mus-nome").value.trim(),l=v("#mus-url").value.trim(),r=v("#mus-cat").value.trim()||"Livre";if(!o||!l)return;const m={id:S(),nome:o,categoria:r,url:l,...pa(l)};if(m.tipo==="link"&&!confirm("Não consegui reconhecer este link como YouTube, Spotify ou áudio direto. Adicionar mesmo assim? (vai abrir em outra aba ao tocar)"))return;const d=[...((p=a.music)==null?void 0:p.faixas)||[],m];try{await e.saveDmDoc("musicas",{faixas:d}),b("Música adicionada.")}catch(c){b(c.message)}},i.querySelectorAll("[data-play]").forEach(t=>t.onclick=()=>{var l;const o=(((l=a.music)==null?void 0:l.faixas)||[]).find(r=>r.id===t.dataset.play);if(o){if(o.tipo==="link"){window.open(o.url,"_blank","noopener");return}a.nowPlaying=o,n()}}),v("#m-stop")&&(v("#m-stop").onclick=()=>{a.nowPlaying=null,n()}),i.querySelectorAll("[data-delmus]").forEach(t=>t.onclick=()=>{var l,r;const o=(((l=a.music)==null?void 0:l.faixas)||[]).filter(m=>m.id!==t.dataset.delmus);((r=a.nowPlaying)==null?void 0:r.id)===t.dataset.delmus&&(a.nowPlaying=null),e.saveDmDoc("musicas",{faixas:o}).catch(m=>b(m.message))})}async function ka(e,{maxSide:a=1600,maxChars:i=85e4}={}){const n=URL.createObjectURL(e);try{const t=await new Promise((d,p)=>{const c=new Image;c.onload=()=>d(c),c.onerror=()=>p(new Error("Não consegui abrir essa imagem.")),c.src=n}),o=t.naturalWidth,l=t.naturalHeight;let r=a,m=.86;for(let d=0;d<10;d++){const p=Math.min(1,r/Math.max(o,l)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(o*p)),c.height=Math.max(1,Math.round(l*p));const f=c.getContext("2d");f.fillStyle="#fff",f.fillRect(0,0,c.width,c.height),f.drawImage(t,0,0,c.width,c.height);const y=c.toDataURL("image/jpeg",m);if(y.length<=i)return y;m>.62?m-=.08:r=Math.round(r*.82)}throw new Error("A imagem ficou grande demais mesmo comprimida. Use um link de imagem.")}finally{URL.revokeObjectURL(n)}}const Aa=e=>/^https?:\/\/\S+$/i.test((e||"").trim());function Sa(e){const{S:a}=e,i=a.maps||[],n=a.mapDraft||(a.mapDraft={nome:"",url:"",file:null});return`<div class="stack">
    <form class="card stack" id="mapnew">
      <h2>🗺️ Novo mapa</h2>
      <div><label for="mp-nome">Nome do mapa</label><input id="mp-nome" required maxlength="60" placeholder="Ex.: Mina Perdida — Nível 1" value="${u(n.nome)}" /></div>
      <div><label for="mp-file">Imagem do aparelho${n.file?` — <b>${u(n.file.name)}</b> selecionada`:""}</label><input id="mp-file" type="file" accept="image/*" /></div>
      <div class="or"><span>ou</span></div>
      <div><label for="mp-url">Link de uma imagem (https://…)</label><input id="mp-url" type="url" inputmode="url" placeholder="https://exemplo.com/mapa.jpg" value="${u(n.url)}" /></div>
      <p class="muted" style="margin:0;font-size:.85rem">Arquivos são reduzidos e comprimidos automaticamente para caber no plano gratuito. Para mapas muito detalhados, use um link (a imagem fica com a qualidade original, mas precisa continuar no ar).</p>
      <button class="btn primary" id="mp-add">Adicionar mapa</button>
    </form>
    <div class="card stack">
      <h2>Mapas da campanha</h2>
      ${i.length?i.map(t=>`<div class="map-item" data-map="${u(t.id)}">
        <div class="grow" style="min-width:10rem">
          <label class="muted" style="margin:0" for="mn-${u(t.id)}">Nome</label>
          <input id="mn-${u(t.id)}" data-mapname="${u(t.id)}" maxlength="60" value="${u(t.nome)}" style="min-height:40px" />
          <small class="muted">${t.tipo==="url"?"Link externo":"Arquivo comprimido"} · ${t.shared?"👥 visível para os jogadores":"🔒 só você vê"}</small>
        </div>
        <div class="row">
          <button class="btn small" data-mapopen="${u(t.id)}">Abrir</button>
          <button class="btn small ${t.shared?"primary":""}" data-mapshare="${u(t.id)}" aria-pressed="${!!t.shared}">${t.shared?"✓ Compartilhado":"Compartilhar"}</button>
          <button class="btn small danger" data-mapdel="${u(t.id)}" aria-label="Excluir ${u(t.nome)}">✕</button>
        </div></div>`).join(""):'<p class="empty-note">Nenhum mapa ainda. Adicione o primeiro acima e toque em Compartilhar quando quiser mostrá-lo aos jogadores.</p>'}
    </div>
  </div>`}function ja(e){const{S:a,app:i}=e,n=()=>a.cid,t=l=>(a.maps||[]).find(r=>r.id===l),o=a.mapDraft||(a.mapDraft={nome:"",url:"",file:null});v("#mp-nome").oninput=l=>{o.nome=l.target.value},v("#mp-url").oninput=l=>{o.url=l.target.value},v("#mp-file").onchange=l=>{o.file=l.target.files[0]||null,e.render()},v("#mapnew").onsubmit=async l=>{l.preventDefault();const r=o.nome.trim(),m=o.file,d=o.url.trim();if(!r)return;if(!m&&!d)return b("Escolha uma imagem ou cole um link.");if(!m&&!Aa(d))return b("O link precisa começar com http:// ou https://");const p=v("#mp-add");p.disabled=!0,p.textContent="Processando…";try{m?await a.be.createMap(n(),{nome:r,tipo:"data",dataUrl:await ka(m)}):await a.be.createMap(n(),{nome:r,tipo:"url",url:d}),b(`Mapa "${r}" adicionado. Toque em Compartilhar para os jogadores verem.`),a.mapDraft={nome:"",url:"",file:null},e.render()}catch(c){b(c.message||"Não consegui adicionar o mapa.")}finally{const c=v("#mp-add");c&&(c.disabled=!1,c.textContent="Adicionar mapa")}},i.querySelectorAll("[data-mapname]").forEach(l=>l.onchange=()=>{var m;const r=l.value.trim();if(!r){l.value=((m=t(l.dataset.mapname))==null?void 0:m.nome)||"";return}a.be.updateMap(n(),l.dataset.mapname,{nome:r}).catch(d=>b(d.message))}),i.querySelectorAll("[data-mapshare]").forEach(l=>l.onclick=()=>{const r=t(l.dataset.mapshare);r&&a.be.updateMap(n(),r.id,{shared:!r.shared}).then(()=>b(r.shared?`"${r.nome}" escondido dos jogadores.`:`"${r.nome}" compartilhado com os jogadores.`)).catch(m=>b(m.message))}),i.querySelectorAll("[data-mapopen]").forEach(l=>l.onclick=()=>{const r=t(l.dataset.mapopen);r&&_({be:a.be,cid:n(),map:r,asDm:!0})}),i.querySelectorAll("[data-mapdel]").forEach(l=>l.onclick=()=>{const r=t(l.dataset.mapdel);r&&confirm(`Excluir o mapa "${r.nome}"? As marcações dos jogadores neste mapa deixam de aparecer.`)&&a.be.deleteMap(n(),r.id).catch(m=>b(m.message))})}const h=v("#app"),s={be:null,comp:null,itensComuns:[],user:null,cid:null,camp:null,chars:[],npcs:[],story:null,combat:null,itemLib:null,music:null,maps:[],nowPlaying:null,tab:"jogadores",open:new Set,openNpc:new Set,inputs:{},off:[],comunsQ:"",comunsCat:"all"},P=()=>`rpgmesa:dm-last:${s.user.uid}`,I=()=>{s.off.forEach(e=>e()),s.off=[],X()};Ea().catch(e=>{h.innerHTML=`<div class="shell"><div class="card">Erro ao iniciar: ${u(e.message)}</div></div>`});async function Ea(){s.be=await K(),Q(s.be,h,{title:"Escudo do Mestre",subtitle:"Entre com sua conta de Mestre para gerenciar suas campanhas.",onSignedOut:()=>{I(),s.camp=null,s.cid=null,s.chars=[],s.nowPlaying=null,j()}},async e=>{s.user=e,h.innerHTML='<p class="muted" style="padding:1rem">Carregando compêndio…</p>',[s.comp,s.itensComuns]=await Promise.all([H(s.be),sa()]);const a=D.get(P());a?M(a):N()})}const G=()=>s.be.mode==="local"?'<p class="banner">Modo demo: dados salvos neste navegador. Abra o Grimório em outra aba (com outra conta) para ver a sincronização.</p>':"";function N(){I(),s.camp=null,s.cid=null,s.nowPlaying=null,j(),D.set(P(),null),s.off.push(s.be.watchMyCampaigns(e=>{var i;const a=((i=v("#cname"))==null?void 0:i.value)||"";e.sort((n,t)=>n.name.localeCompare(t.name)),h.innerHTML=`<div class="shell stack" style="max-width:640px">
      <div class="topbar" style="margin:0"><h1 style="margin:0">Escudo do Mestre</h1>
        <div class="row"><a class="btn small" href="./grimorio.html" title="Ir para o Grimório do Aventureiro">📜 Grimório</a>${F(s.user)}</div></div>${G()}
      ${e.length?`<div class="card stack"><h2>Suas campanhas</h2>${e.map(n=>`<button class="btn" style="width:100%;justify-content:space-between" data-open="${n.id}"><span>${u(n.name)}</span><span class="muted">${u(n.joinCode)}</span></button>`).join("")}</div>`:""}
      <section class="card stack"><h2>Compêndio de regras</h2>
        <p style="margin:0">${s.comp.completo?`Carregado: <b>${s.comp.spells.length}</b> magias, <b>${s.comp.feats.length}</b> talentos, <b>${s.comp.classes.length}</b> classes, <b>${s.comp.species.length}</b> espécies, <b>${s.comp.backgrounds.length}</b> antecedentes, <b>${s.comp.items.length}</b> itens.`:"Ainda não importado — os jogadores veem só uma amostra."}</p>
        <label class="btn" style="width:100%">📂 Importar compendio.json<input id="compfile" type="file" accept=".json,application/json" hidden></label>
        <p class="muted" style="margin:0;font-size:.85rem">O compêndio fica no Firebase, visível só para quem faz login. Não vai para o GitHub.</p>
      </section>
      <form class="card stack" id="f"><h2>Nova campanha</h2>
        <div><label for="cname">Nome da campanha</label><input id="cname" required maxlength="60" placeholder="A Mina Perdida de Phandelver" value="${u(a)}" /></div>
        <button class="btn primary">Criar sala</button></form></div>`,V(s.be,h),h.querySelectorAll("[data-open]").forEach(n=>n.onclick=()=>M(n.dataset.open)),v("#compfile").onchange=async n=>{const t=n.target.files[0];if(t)try{const o=JSON.parse(await t.text()),l=J(o);b("Importando compêndio…"),await s.be.saveCompendium(o),s.comp=await H(s.be,{force:!0}),b(`Compêndio importado: ${l.magias} magias, ${l.talentos} talentos, ${l.classes} classes.`),N()}catch(o){b(/permission|insufficient/i.test(o.message)?"Sem permissão: só a conta de administrador pode importar o compêndio.":"Erro: "+o.message)}},v("#f").onsubmit=async n=>{n.preventDefault();try{const{id:t}=await s.be.createCampaign(v("#cname").value.trim());M(t)}catch(t){b(t.message)}}}))}function M(e){I(),s.cid=e,s.camp=null,s.chars=[],s.npcs=[],s.story=null,s.combat=null,s.itemLib=null,s.music=null,s.maps=[],s.nowPlaying=null,s.tab="jogadores",D.set(P(),e),s.off.push(s.be.watchCampaign(e,a=>{if(!a||a.dmUid!==s.user.uid)return N();s.camp=a,g()})),s.off.push(s.be.watchPartyCharacters(e,a=>{const i=Object.fromEntries(s.chars.map(n=>[n.id,n.state.hp.current+n.state.hp.temp]));s.chars=a.sort((n,t)=>n.name.localeCompare(t.name)),g(),a.forEach(n=>{var l;const t=i[n.id],o=n.state.hp.current+n.state.hp.temp;t!=null&&t!==o&&((l=document.querySelector(`[data-pc="${n.id}"]`))==null||l.classList.add(o<t?"flash-dmg":"flash-heal"))})})),s.off.push(s.be.watchNpcs(e,a=>{s.npcs=a.sort((i,n)=>i.nome.localeCompare(n.nome)),g()})),s.off.push(s.be.watchDmDoc(e,"notas",a=>{s.story=a||{texto:""},g()})),s.off.push(s.be.watchDmDoc(e,"sessao",a=>{s.sessao=a||{},g()})),s.off.push(s.be.watchDmDoc(e,"itens",a=>{s.itemLib=a||{itens:[]},g()})),s.off.push(s.be.watchCombat(e,a=>{s.combat=a||{ordem:[],turno:0,rodada:1},g()})),s.off.push(s.be.watchMaps(e,!0,a=>{s.maps=a,g()})),s.off.push(s.be.watchDmDoc(e,"musicas",a=>{s.music=a||{faixas:[]},g()}))}const $={get S(){return s},app:h,render:()=>g(),toast:b,createNpc:e=>s.be.createNpc(s.cid,e),updateNpc:(e,a)=>s.be.updateNpc(s.cid,e,a),deleteNpc:e=>s.be.deleteNpc(s.cid,e),saveDmDoc:(e,a)=>s.be.saveDmDoc(s.cid,e,a),saveCombat:e=>s.be.saveCombat(s.cid,e)};let q=null;function Na(){let e=document.getElementById("music-bar");return e||(e=document.createElement("div"),e.id="music-bar",document.body.appendChild(e)),e}function j(){const e=Na(),a=s.nowPlaying;if(!a){e.classList.remove("show"),e.innerHTML="",q=null;return}if(q===a.id)return;q=a.id,e.classList.add("show");let i="";a.tipo==="youtube"?i=`<iframe src="https://www.youtube.com/embed/${a.videoId}?autoplay=1&controls=1" allow="autoplay" style="width:200px;height:60px;border:0;border-radius:8px" title="Player"></iframe>`:a.tipo==="spotify"?i=`<iframe src="${u(a.embedUrl)}?utm_source=generator" width="260" height="80" style="border:0;border-radius:8px" allow="autoplay; encrypted-media" title="Player"></iframe>`:a.tipo==="audio"&&(i=`<audio src="${u(a.url)}" autoplay loop controls style="width:220px"></audio>`),e.innerHTML=`<div class="row" style="align-items:center;gap:.6rem;flex-wrap:nowrap">
    <div style="min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:140px">${u(a.nome)}</b><span class="muted" style="font-size:.78rem">${u(a.categoria||"")}</span></div>
    ${i}<button class="btn small danger" id="mb-stop">✕</button></div>`,v("#mb-stop",e).onclick=()=>{s.nowPlaying=null,g()}}function g(){if(!s.camp){j();return}if(W(g))return;const e=Object.values(s.camp.members||{}).filter(a=>a==="player").length;Y(()=>{h.innerHTML=`<div class="shell">
      <div class="topbar">
        <div><h1 style="margin:0">${u(s.camp.name)}</h1><span class="muted">${e} jogador(es) na sala · ${s.chars.length} ficha(s)</span></div>
        <div class="row"><span class="muted">Código da sala</span><span class="code" id="code">${u(s.camp.joinCode)}</span>
          <button class="btn small" id="copy">Copiar</button><button class="btn small" id="back">Campanhas</button>
          <a class="btn small" href="./grimorio.html" title="Ir para o Grimório do Aventureiro">📜</a>${F(s.user)}</div>
      </div>
      ${G()}
      <nav class="filters" role="tablist" style="margin-bottom:.75rem">${ra.map(([a,i,n])=>`<button role="tab" aria-pressed="${s.tab===a}" data-tab="${a}">${i} ${n}</button>`).join("")}</nav>
      ${qa()}
    </div>`,v("#copy").onclick=()=>{var a;return(a=navigator.clipboard)==null?void 0:a.writeText(s.camp.joinCode).then(()=>b("Código copiado."))},v("#back").onclick=N,V(s.be,h),h.querySelectorAll("[data-tab]").forEach(a=>a.onclick=()=>{s.tab=a.dataset.tab,g()}),Ma()}),j()}function qa(){return s.tab==="combate"?ua($):s.tab==="npcs"?ba($):s.tab==="historia"?ha($):s.tab==="sessao"?__sessaoHTML($):s.tab==="itens"?ya($):s.tab==="mapas"?Sa($):s.tab==="musica"?Ca($):s.chars.length?`<div class="party">${s.chars.map(Da).join("")}</div>`:`<div class="card empty"><h2>Esperando os aventureiros…</h2><p class="muted">Peça para cada jogador entrar no Grimório com a própria conta, abrir o personagem e, na aba <b>Ficha → Mesa</b>, digitar o código <b>${u(s.camp.joinCode)}</b>.</p></div>`}function Ma(){if(s.tab==="combate")return va($);if(s.tab==="npcs")return fa($);if(s.tab==="historia")return ga($);if(s.tab==="sessao")return __sessaoBind($);if(s.tab==="itens")return wa($);if(s.tab==="mapas")return ja($);if(s.tab==="musica")return xa($);Pa()}function Da(e){const a=U(e,s.comp),{hp:i,conditions:n=[],dead:t,deathSaves:o={}}=e.state,l=i.max+i.temp,r=i.current/i.max,m=r>.5?"":r>.25?"mid":"low",d=Object.entries(e.state.spellSlots||{}),p=`${a.speciesLabel} · ${Z(e.build,s.comp)}`;return`<article class="card pc stack ${t?"dead":i.current===0?"down":""}" data-pc="${e.id}">
    <div><h3>${u(e.name)}</h3><div class="meta">${u(p)} · jogador: ${u(e.ownerName||"—")}</div></div>
    <div class="hpline"><span><b>${i.current}</b> / ${i.max} PV ${i.temp?`<span style="color:var(--temp)">+${i.temp}</span>`:""}</span>
      ${t?'<span class="chip bad">MORTO</span>':i.current===0?`<span class="chip bad">Caído · ✓${o.success||0} ✗${o.fail||0}</span>`:""}</div>
    <div class="hpbar"><div class="cur ${m}" style="width:${i.current/l*100}%"></div><div class="tmp" style="width:${i.temp/l*100}%"></div></div>
    <div class="ctl">
      <input type="number" inputmode="numeric" min="0" placeholder="0" aria-label="Valor para ${u(e.name)}" data-amt="${e.id}" value="${u(s.inputs[e.id]||"")}" />
      <button class="btn danger" data-hp="dano" data-id="${e.id}" title="Dano">−</button>
      <button class="btn heal" data-hp="cura" data-id="${e.id}" title="Cura">+</button>
      <button class="btn temp" data-hp="temp" data-id="${e.id}" title="PV temporário">T</button>
    </div>
    <div class="kv"><div><b>${a.ac}</b>CA</div><div><b>${A(a.initiative)}</b>Inic.</div><div><b>${a.passivePerception}</b>Perc. pass.</div><div><b>${a.spellDC??"—"}</b>CD magia</div></div>
    ${a.fx.lista.length?`<div class="row">${a.fx.lista.map(c=>`<span class="chip">${u(c.nome)}${c.rounds!=null?` · ${c.rounds}r`:""}</span>`).join("")}</div>`:""}
    ${n.length?`<div class="row">${n.map(c=>`<button class="chip bad" data-rmcond="${c}" data-id="${e.id}" title="Remover">${T[c]||c} ✕</button>`).join("")}</div>`:""}
    ${d.length?`<div class="slotrow">${d.map(([c,f])=>`<button data-slot="${c}" data-id="${e.id}" title="Clique: gastar · Shift+clique: recuperar">${c}º ${f.max-f.used}/${f.max}</button>`).join("")}</div>`:""}
    <details class="more" data-more="${e.id}" ${s.open.has(e.id)?"open":""}><summary>Ficha completa</summary>
      <div class="stack" style="margin-top:.5rem">
        <div class="row"><label for="hpmax-${e.id}" style="margin:0">PV máximo</label>
          <input id="hpmax-${e.id}" data-hpmax="${e.id}" type="number" inputmode="numeric" min="1" style="width:5.5rem" value="${i.max}" />
          <span class="muted" style="font-size:.8rem">rolado no dado com o jogador</span></div>
        <div class="abil">${aa.map(([c,f])=>`<div><small>${f.slice(0,3)}</small><b>${A(a.mods[c])}</b><small>${e.build.abilities[c]} · TR ${A(a.saves[c])}</small></div>`).join("")}</div>
        <div class="skl">${a.skills.map(c=>`<div>${c.prof?"●":"○"} ${c.nome} ${A(c.bonus)}</div>`).join("")}</div>
        <select data-addcond="${e.id}" aria-label="Aplicar condição"><option value="">Aplicar condição…</option>
          ${ea.filter(c=>!n.includes(c)).map(c=>`<option value="${c}">${T[c]||c}</option>`).join("")}</select>
        ${(e.build.feats||[]).length?`<div><small class="muted">Talentos</small><div style="font-size:.88rem">${e.build.feats.map(c=>{var f;return u(((f=s.comp.byId.feats[c.id])==null?void 0:f.nome)||c.id)}).join(", ")}</div></div>`:""}
        ${(e.inventory||[]).length?`<div><small class="muted">Inventário</small><div style="font-size:.88rem">${e.inventory.map(c=>`${c.equipado?"🛡️":""}${u(c.nome)}${c.qtd>1?" ×"+c.qtd:""}`).join(", ")}</div></div>`:""}
        <div><small class="muted">Moedas</small><div style="font-size:.88rem">${["pl","po","pe","pp","pc"].map(c=>{var f;return`${Number((f=e.coins)==null?void 0:f[c])||0} ${c.toUpperCase()}`}).join(" · ")}</div></div>
        ${e.notes?`<div><small class="muted">Anotações do jogador</small><div style="white-space:pre-wrap;font-size:.9rem">${u(e.notes)}</div></div>`:""}
        <ul class="log">${(e.state.log||[]).map(c=>`<li>${u(c)}</li>`).join("")}</ul>
      </div></details>
  </article>`}function La(e,a){a&&(s.chars=s.chars.map(i=>{if(i.id!==e)return i;const n=structuredClone(i);return Object.entries(a).forEach(([t,o])=>ia(n,t,o)),n}),g())}function Pa(){const e=a=>s.chars.find(i=>i.id===a);h.querySelectorAll("[data-amt]").forEach(a=>{a.oninput=()=>s.inputs[a.dataset.amt]=a.value,a.onkeydown=i=>{i.key==="Enter"&&h.querySelector(`[data-hp="${i.shiftKey?"cura":"dano"}"][data-id="${a.dataset.amt}"]`).click()}}),h.querySelectorAll("[data-hp]").forEach(a=>a.onclick=async()=>{const i=a.dataset.id,n=Number(s.inputs[i]);if(!n)return b("Digite um valor.");s.inputs[i]="";const t=e(i),o=await ta(s.be,i,a.dataset.hp,n,{},"Mestre");La(i,o.patch),b(`${t==null?void 0:t.name}: ${o.log.at(-1)??""}${o.concentrationDC&&(t!=null&&t.state.concentration)?` · Concentração CD ${o.concentrationDC}`:""}`)}),h.querySelectorAll("[data-hpmax]").forEach(a=>a.onchange=()=>{const i=e(a.dataset.hpmax),n=Math.max(1,Number(a.value)||1);s.be.updateCharacter(i.id,{"state.hp":{...i.state.hp,max:n,current:Math.min(i.state.hp.current,n)}})}),h.querySelectorAll("[data-slot]").forEach(a=>a.onclick=i=>{const n=e(a.dataset.id),t=a.dataset.slot,o=n.state.spellSlots[t],l=i.shiftKey?Math.max(0,o.used-1):Math.min(o.max,o.used+1);s.be.updateCharacter(n.id,{[`state.spellSlots.${t}.used`]:l})}),h.querySelectorAll("[data-rmcond]").forEach(a=>a.onclick=()=>{const i=e(a.dataset.id);s.be.updateCharacter(i.id,{"state.conditions":i.state.conditions.filter(n=>n!==a.dataset.rmcond)})}),h.querySelectorAll("[data-addcond]").forEach(a=>a.onchange=()=>{const i=e(a.dataset.addcond);a.value&&s.be.updateCharacter(i.id,{"state.conditions":[...i.state.conditions||[],a.value]})}),h.querySelectorAll("[data-more]").forEach(a=>a.ontoggle=()=>a.open?s.open.add(a.dataset.more):s.open.delete(a.dataset.more))}
