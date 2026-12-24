(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const appView = $("#appView"), appName = $("#appName"), appContent = $("#appContent");
  const panels = ["controlPanel","notificationPanel","switcherPanel"];
  const installed = new Set();
  let currentTab = "Featured";
  const appMeta = {
    sileo:["S","Sileo"], jailbreak:["✳","Jailbreak Lab"], settings:["⚙","Settings"],
    files:["▰","Files"], terminal:["⌘","Terminal"], store:["A","App Store"],
    photos:["✿","Photos"], about:["C","About"]
  };
  const safe = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function hidePanels(){panels.forEach(id=>$("#"+id).hidden=true);}
  function closeApp(){appView.hidden=true;}
  function row(icon,title,desc,right=""){return `<div class="item-row"><span class="item-icon">${icon}</span><div class="item-main"><b>${title}</b><small>${desc}</small></div>${right}</div>`;}
  function renderSileo(){
    appName.textContent="Sileo";
    const packages=[
      ["SnowBoard","Theme customization concept","Themes","✦"],
      ["NewTerm","Terminal interface concept","Utilities","⌘"],
      ["Filza","File browser concept","Utilities","▰"],
      ["Cylinder Reborn","Home screen animation concept","Tweaks","◈"],
      ["StatusBarX","Status bar customization concept","Tweaks","⌁"],
      ["Velvet","Notification styling concept","Themes","◇"]
    ];
    appContent.innerHTML=`<div class="app-kicker">PACKAGE EXPLORER · FICTIONAL CATALOG</div><h2>Discover packages.</h2><p>This is a Sileo-inspired interface demo. Package actions only update temporary page state; nothing is downloaded, installed or executed.</p><div class="hero-card"><strong>Welcome to Sileo UI</strong><span>Browse a fictional community package catalog.</span></div><div class="tabs">${["Featured","Tweaks","Utilities","Themes"].map(t=>`<button class="tab ${currentTab===t?"active":""}" data-tab="${t}">${t}</button>`).join("")}</div><div id="packageList"></div><p class="fineprint">No real repositories are configured. Do not add real package sources to this simulator.</p>`;
    appContent.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>{currentTab=b.dataset.tab;renderSileo();}));
    const visible=currentTab==="Featured"?packages:packages.filter(p=>p[2]===currentTab);
    $("#packageList").innerHTML=visible.map(p=>row(p[3],p[0],p[1],`<button class="action" data-package="${p[0]}" ${installed.has(p[0])?"disabled":""}>${installed.has(p[0])?"Added":"GET"}</button>`)).join("")||"<p>No demo packages in this category.</p>";
    $("#packageList").querySelectorAll("[data-package]").forEach(b=>b.addEventListener("click",()=>{installed.add(b.dataset.package);renderSileo();}));
  }
  function renderJailbreak(){
    appName.textContent="Jailbreak Lab";
    appContent.innerHTML=`<div class="app-kicker">SANDBOXED SIMULATION</div><h2>Jailbreak status.</h2><p>This screen is a visual demonstration only. It does not exploit iOS, modify the device, obtain elevated permissions or bypass security.</p><div class="hero-card"><strong id="jbState">Not simulated</strong><span id="jbCaption">Preview a simulated status below.</span></div><button class="action" id="jbToggle">Run visual simulation</button>${row("✓","Browser sandbox","This page's normal web environment",'<span class="pill">ACTIVE</span>')}${row("×","Kernel access","Not available to a website",'<span class="pill">NONE</span>')}${row("×","Device modification","No device changes are made",'<span class="pill">BLOCKED</span>')}`;
    $("#jbToggle").addEventListener("click",()=>{const on=$("#jbState").textContent!=="Simulated active";$("#jbState").textContent=on?"Simulated active":"Not simulated";$("#jbCaption").textContent=on?"Demo state enabled. Your device is unchanged.":"Demo state disabled.";$("#jbToggle").textContent=on?"Reset simulation":"Run visual simulation";});
  }
  function renderSettings(){
    appName.textContent="Settings";
    appContent.innerHTML=`<div class="app-kicker">DEVICE PREFERENCES</div><h2>Settings</h2><p>These controls affect only the simulator's appearance.</p>${["Dark appearance","Reduce motion","Show demo notifications","Crimson accent"].map((x,i)=>`<div class="setting-row"><div class="item-main"><b>${x}</b><small>Local interface preference</small></div><button class="toggle ${i===0||i===3?"on":""}" aria-label="Toggle ${x}"></button></div>`).join("")}<div class="hero-card"><strong>Simulator version 2.0.0</strong><span>Static browser app · no native system access</span></div>`;
    appContent.querySelectorAll(".toggle").forEach(b=>b.addEventListener("click",()=>b.classList.toggle("on")));
  }
  function renderFiles(){
    appName.textContent="Files";
    appContent.innerHTML=`<div class="app-kicker">DEMO FILE BROWSER</div><h2>Browse</h2><p>Sample locations for the interface preview. No local device files or cloud accounts are accessed.</p>${[["▰","On My iPad","Sample folder · 3 items"],["☁","iCloud Drive","Not connected"],["◷","Recently Deleted","Empty demo folder"],["⬇","Downloads","Sample folder"]].map(x=>row(x[0],x[1],x[2],'<span class="pill">DEMO</span>')).join("")}`;
  }
  function renderTerminal(){
    appName.textContent="Terminal";
    appContent.innerHTML=`<div class="app-kicker">SIMULATED COMMAND LINE</div><h2>Terminal</h2><p>Commands are handled by a small JavaScript demo interpreter. No operating-system shell is invoked.</p><div class="term-box" id="termOutput">CART3R WEB SIM [2.0.0]<br>Type <b>help</b> to list available demo commands.<br><br></div><form class="term-form" id="termForm"><input id="termInput" placeholder="help / status / date" autocomplete="off"><button>RUN</button></form>`;
    $("#termForm").addEventListener("submit",e=>{e.preventDefault();const input=$("#termInput"),out=$("#termOutput"),cmd=input.value.trim().toLowerCase();const replies={help:"Commands: help, status, date, packages, clear",status:"SIMULATION ONLINE · NO KERNEL ACCESS",date:new Date().toLocaleString(),packages:`${installed.size} fictional package(s) added in this session`};if(cmd==="clear")out.innerHTML="";else out.innerHTML+=`<br>&gt; ${safe(cmd)}<br>${safe(replies[cmd]||"Unknown demo command. Type help.")}<br>`;input.value="";out.scrollTop=out.scrollHeight;});
  }
  function renderStore(){
    appName.textContent="App Store";
    appContent.innerHTML=`<div class="app-kicker">DISCOVER · DEMO STORE</div><h2>Explore apps.</h2><p>Fictional app listings for the simulator. These cards do not link to downloads.</p>${[["◉","Focus","Productivity concept"],["♫","Soundscape","Audio player concept"],["▦","Widgets+","Home screen widgets concept"],["⌁","Orbit","Browser utility concept"]].map(x=>row(x[0],x[1],x[2],'<span class="pill">PREVIEW</span>')).join("")}`;
  }
  function renderPhotos(){
    appName.textContent="Photos";
    appContent.innerHTML=`<div class="app-kicker">PHOTO LIBRARY · SAMPLE</div><h2>Memories.</h2><p>A sample photo grid using CSS gradients. No photos are read from your device.</p><div class="photo-grid"><div></div><div></div><div></div><div></div><div></div><div></div></div>`;
  }
  function renderAbout(){
    appName.textContent="About";
    appContent.innerHTML=`<div class="app-kicker">CART3R PROJECT</div><h2>About this simulator.</h2><p>CART3R iOS SIM 2.0 is a browser-based interface demonstration made with HTML, CSS and vanilla JavaScript.</p>${row("⌘","Runtime","Browser JavaScript")}${row("◇","Kernel","No real kernel included")}${row("▧","Graphics","Browser-managed rendering")}${row("▣","Packages","Fictional catalog only")}${row("⌁","Compatibility","Modern mobile and desktop browsers")}`;
  }
  const renderers={sileo:renderSileo,jailbreak:renderJailbreak,settings:renderSettings,files:renderFiles,terminal:renderTerminal,store:renderStore,photos:renderPhotos,about:renderAbout};
  function launch(name){
    hidePanels();
    if(name==="control"){openControl();return;}
    if(name==="notifications"){openNotifications();return;}
    if(name==="switcher"){openSwitcher();return;}
    if(!renderers[name])return;
    renderers[name]();appView.hidden=false;
  }
  function openControl(){closeApp();hidePanels();$("#controlPanel").hidden=false;}
  function openNotifications(){closeApp();hidePanels();$("#notificationPanel").hidden=false;}
  function openSwitcher(){
    closeApp();hidePanels();
    $("#switcherGrid").innerHTML=Object.entries(appMeta).map(([id,v])=>`<button class="switch-card" data-switch="${id}"><span>${v[0]}</span><b>${v[1]}</b><small>Tap to open app</small></button>`).join("");
    $("#switcherGrid").querySelectorAll("[data-switch]").forEach(b=>b.addEventListener("click",()=>launch(b.dataset.switch)));
    $("#switcherPanel").hidden=false;
  }
  document.querySelectorAll("[data-launch]").forEach(b=>b.addEventListener("click",()=>launch(b.dataset.launch)));
  $("#appHome").addEventListener("click",closeApp);$("#appClose").addEventListener("click",closeApp);
  document.querySelectorAll("[data-dismiss]").forEach(b=>b.addEventListener("click",()=>$("#"+b.dataset.dismiss).hidden=true));
  $("#controlBtn").addEventListener("click",openControl);$("#notifyBtn").addEventListener("click",openNotifications);
  $("#fullBtn").addEventListener("click",()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.();});
  $("#homeIndicator").addEventListener("click",()=>{hidePanels();closeApp();});
  document.querySelectorAll("[data-toggle]").forEach(b=>b.addEventListener("click",()=>b.classList.toggle("active")));
  function wireSlider(id,out){const el=$("#"+id);el.addEventListener("input",()=>{$(out).textContent=el.value+"%";if(id==="brightness")$("#wallpaper").style.filter=`brightness(${Number(el.value)/80})`;});}
  wireSlider("brightness","#brightnessOut");wireSlider("volume","#volumeOut");
  $("#clearNotifications").addEventListener("click",()=>{$("#notificationPanel").querySelectorAll(".notification").forEach(n=>n.remove());$("#notificationPanel").insertAdjacentHTML("beforeend",'<p class="fineprint">No new notifications.</p>');});
  function clock(){const d=new Date(),t=d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});$("#clock").textContent=t;$("#bigClock").textContent=t;$("#date").textContent=d.toLocaleDateString([],{weekday:"long",month:"long",day:"numeric"}).toUpperCase();}
  clock();setInterval(clock,15000);
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){hidePanels();closeApp();}});
})();