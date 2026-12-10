/* よろず道具箱 テーマ切替トグル（seo-tools/build_theme.py 生成）
   デフォルトは元のデザイン。「RED」ボタンで神道系シンプルに切り替わり、
   選択は localStorage yd_theme_v1 に保持する。
   既存の DEF/HUD 切替（ido_theme_v1）と三択として連動し、競合しない。 */
(function(){
  var KEY="yd_theme_v1";
  function stored(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  function save(v){try{
    if(v)localStorage.setItem(KEY,v);else localStorage.removeItem(KEY);
  }catch(e){}}
  function isShinto(){
    return document.documentElement.getAttribute("data-yd-theme")==="shinto";
  }
  // 描画前に保存済み選択を当てる（このスクリプトは head で同期実行）
  if(stored()==="shinto"){
    document.documentElement.setAttribute("data-yd-theme","shinto");
    document.documentElement.dataset.theme="kuma";
  }
  function sync(btn){
    var on=isShinto();
    if(btn)btn.setAttribute("aria-pressed",String(on));
    if(on){
      document.querySelectorAll("[data-ido-theme]").forEach(function(b){
        b.setAttribute("aria-pressed","false");
      });
    }
  }
  function setShinto(on,btn){
    if(on){
      document.documentElement.setAttribute("data-yd-theme","shinto");
      document.documentElement.dataset.theme="kuma";
      try{localStorage.setItem("ido_theme_v1","kuma");}catch(e){}
      save("shinto");
    }else{
      document.documentElement.removeAttribute("data-yd-theme");
      save(null);
    }
    sync(btn);
  }
  function mount(){
    if(document.querySelector(".yd-theme-btn"))return;
    var btn=document.createElement("button");
    btn.type="button";
    btn.className="yd-theme-btn";
    btn.textContent="RED";
    btn.title="RED表示に切り替え";
    btn.setAttribute("aria-pressed",String(isShinto()));
    btn.addEventListener("click",function(){setShinto(!isShinto(),btn);});
    var sw=document.querySelector(".ido-theme-switch");
    if(sw){
      sw.appendChild(btn);
    }else{
      btn.classList.add("yd-theme-pill");
      var host=document.querySelector(".sitenav .sn-in")||
               document.querySelector(".sitenav")||
               document.querySelector(".sitebar .sb-in")||
               document.querySelector(".sitebar")||
               document.querySelector(".ido-sitebar");
      if(host){host.appendChild(btn);}
      else{btn.classList.add("yd-theme-fixed");document.body.appendChild(btn);}
    }
    // DEF/HUD を押したら神道は解除（三択として振る舞う）
    document.querySelectorAll("[data-ido-theme]").forEach(function(b){
      b.addEventListener("click",function(){
        if(isShinto())setShinto(false,btn);
      });
    });
    sync(btn);
  }
  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",mount);
  }else{mount();}
})();
