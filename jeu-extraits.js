document.addEventListener("DOMContentLoaded", async () => {
  const game = document.getElementById("readingGame");
  if (!game) return;
  const $ = id => document.getElementById(id);
  const file = game.dataset.excerpts;
  const book = game.dataset.book || "ce livre";
  const storageKey = "pm_game_progress_" + file.replace(/[^a-z0-9_-]/gi, "_");
  let excerpts;
  try {
    const response = await fetch(file, { cache: "no-cache" });
    if (!response.ok) throw new Error("Fichier d'extraits introuvable");
    excerpts = await response.json();
    if (!Array.isArray(excerpts) || excerpts.length < 1) throw new Error("Aucun extrait trouvé");
  } catch (error) {
    $("stageIntro").textContent = "Impossible de charger les extraits. Vérifiez que le fichier JSON est présent à côté de cette page et que le site est ouvert depuis un serveur web.";
    $("guessButton").disabled = true;
    return;
  }
  const total = excerpts.length;
  let state;
  const freshSecrets = () => {
    const pool = Array.from({length:20}, (_,i)=>i+1);
    for (let i=pool.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
    return pool.slice(0,total);
  };
  const freshState = () => ({ stage:0, attempts:0, secrets:freshSecrets(), unlocked:[], completed:false });
  try {
    state = JSON.parse(localStorage.getItem(storageKey)) || freshState();
    if (!Array.isArray(state.secrets) || state.secrets.length!==total || !Array.isArray(state.unlocked)) state=freshState();
    state.stage = Math.max(0, Math.min(total-1, Number(state.stage)||0));
  } catch (_) { state=freshState(); }
  const save = () => localStorage.setItem(storageKey, JSON.stringify(state));
  const countLabel = n => `${n} tentative${n>1?'s':''} restante${n>1?'s':''}`;
  function renderArchive() {
    const archive=$("unlockedArchive"); archive.replaceChildren();
    state.unlocked.slice().sort((a,b)=>a-b).forEach(i=>{
      const item=document.createElement('details'); item.className='unlocked-item';
      const summary=document.createElement('summary'); summary.textContent=`Extrait ${i+1} — ${excerpts[i].title}`; item.appendChild(summary);
      const body=document.createElement('div'); body.className='prose';
      excerpts[i].paragraphs.forEach(txt=>{const p=document.createElement('p');p.textContent=txt;body.appendChild(p);});
      item.appendChild(body); archive.appendChild(item);
    });
    $("unlockedArchiveWrap").hidden = state.unlocked.length===0;
  }
  function renderStage() {
    const i=state.stage;
    $("stageLabel").textContent=`DÉFI ${i+1} SUR ${total}`;
    $("stageTitle").textContent=`${excerpts[i].title}`;
    $("stageIntro").textContent="Trouvez le nombre secret entre 1 et 20. Vous disposez de quatre tentatives.";
    $("numberGuess").value=""; $("numberGuess").disabled=false; $("guessButton").disabled=false;
    $("guessFeedback").textContent=""; $("attemptCounter").textContent=countLabel(4-state.attempts);
    $("retryStage").hidden=true; $("nextStage").hidden=true; $("completionPanel").hidden=true;
    $("excerptPanel").hidden=true;
    $("excerptText").replaceChildren();
    $("restartGame").hidden=false;
    renderArchive(); save();
  }
  function revealCurrent() {
    const i=state.stage;
    if (!state.unlocked.includes(i)) state.unlocked.push(i);
    state.attempts=0;
    $("guessFeedback").textContent="Bravo ! Ce passage est maintenant débloqué.";
    $("numberGuess").disabled=true; $("guessButton").disabled=true;
    $("attemptCounter").textContent="Défi réussi";
    $("excerptHeading").textContent=`Extrait ${i+1} — ${excerpts[i].title}`;
    const content=$("excerptText"); content.replaceChildren();
    excerpts[i].paragraphs.forEach(txt=>{const p=document.createElement('p');p.textContent=txt;content.appendChild(p);});
    $("excerptPanel").hidden=false;
    if (i<total-1) { $("nextStage").textContent=`Passer au défi ${i+2}`; $("nextStage").hidden=false; }
    else { $("completionPanel").hidden=false; state.completed=true; }
    renderArchive(); save();
  }
  function restoreIfUnlocked() {
    if (state.unlocked.includes(state.stage)) {
      const i=state.stage;
      $("stageLabel").textContent=`DÉFI ${i+1} SUR ${total}`;
      $("stageTitle").textContent=excerpts[i].title;
      $("stageIntro").textContent="Vous avez déjà débloqué cet extrait.";
      $("numberGuess").disabled=true; $("guessButton").disabled=true;
      $("attemptCounter").textContent="Défi réussi";
      $("excerptHeading").textContent=`Extrait ${i+1} — ${excerpts[i].title}`;
      const content=$("excerptText"); content.replaceChildren();
      excerpts[i].paragraphs.forEach(txt=>{const p=document.createElement('p');p.textContent=txt;content.appendChild(p);});
      $("excerptPanel").hidden=false;
      if (i<total-1) { $("nextStage").textContent=`Passer au défi ${i+2}`; $("nextStage").hidden=false; }
      else $("completionPanel").hidden=false;
      $("retryStage").hidden=true; renderArchive();
    }
  }
  $("guessButton").addEventListener('click',()=>{
    const value=Number($("numberGuess").value);
    if (!Number.isInteger(value)||value<1||value>20) { $("guessFeedback").textContent="Choisissez un nombre entier entre 1 et 20."; return; }
    state.attempts++;
    if (value===state.secrets[state.stage]) { revealCurrent(); return; }
    const remaining=4-state.attempts;
    $("attemptCounter").textContent=countLabel(remaining);
    if (remaining>0) $("guessFeedback").textContent=value<state.secrets[state.stage]?"C'est plus ! Essayez encore.":"C'est moins ! Essayez encore.";
    else {
      $("guessFeedback").textContent="Les quatre tentatives sont utilisées. Pas de souci : vous pouvez rejouer ce défi sans perdre les extraits déjà découverts.";
      $("guessButton").disabled=true; $("numberGuess").disabled=true; $("retryStage").hidden=false;
    }
    save();
  });
  $("retryStage").addEventListener('click',()=>{
    const used=new Set(state.secrets.filter((_,i)=>i!==state.stage));
    let n; do { n=1+Math.floor(Math.random()*20); } while(used.has(n));
    state.secrets[state.stage]=n; state.attempts=0;
    $("retryStage").hidden=true; renderStage();
  });
  $("nextStage").addEventListener('click',()=>{ state.stage=Math.min(total-1,state.stage+1); state.attempts=0; renderStage(); restoreIfUnlocked(); });
  $("restartGame").addEventListener('click',()=>{
    if (!confirm("Recommencer tous les défis ? Les extraits déjà débloqués resteront accessibles.")) return;
    state.secrets=freshSecrets(); state.stage=0; state.attempts=0; state.completed=false; renderStage();
  });

  renderStage(); restoreIfUnlocked();
});
