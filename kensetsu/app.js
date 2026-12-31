(function(){
  var LINK = window.__LINK || function(s){ return s === 'home' ? 'index.html' : s + '.html'; };
  var T = {
    denki:{code:'電',name:'電気工事業',slug:'denki'},
    tobi:{code:'と',name:'とび・土工工事業',slug:'tobi'},
    netsu:{code:'絶',name:'熱絶縁工事業',slug:'netsu'},
    kikai:{code:'機',name:'機械器具設置工事業',slug:'kikai'},
    kou:{code:'鋼',name:'鋼構造物工事業',slug:'kou'},
    kan:{code:'管',name:'管工事業',slug:null},
    kai:{code:'解',name:'解体工事業',slug:null}
  };
  var WORKS = [
    {id:'w1',label:'建物の配線・分電盤・照明・コンセント',t:'denki',why:'構内電気設備や照明設備の工事は電気工事に当たります。建設業許可とは別に、電気工事業の登録（届出）も必要です。',more:'denki-touroku'},
    {id:'w2',label:'受変電設備・発電設備の設置',t:'denki',why:'変電設備・発電設備の工事は電気工事の代表例です。ただし発電機本体の据付けが中心なら、機械器具設置との関係も確認します。'},
    {id:'w3',label:'太陽光発電設備の設置',t:'denki',why:'兵庫県では発電設備工事として電気工事業の許可が必要とされています。ただし、パネル自体が屋根材として機能するものを屋根に設置する工事は屋根工事です。'},
    {id:'w4',label:'足場の組立て・解体',t:'tobi',why:'足場等仮設工事は、とび・土工・コンクリート工事の例示に入っています。'},
    {id:'w5',label:'重量物の揚重・運搬・配置',t:'tobi',why:'重量物の揚重運搬配置工事は、とび・土工・コンクリート工事です。兵庫県では、組立てを伴わずに完成品を架台に据え付けるだけの工事も、とび・土工に当たるとされています。',more:'kikai-toriniku'},
    {id:'w6',label:'加工済みの鉄骨を現場で組み立てるだけ',t:'tobi',why:'すでに加工された鉄骨を現場で組み立てることのみを請けるのは、とび・土工・コンクリート工事の「鉄骨組立工事」です。',more:'tekkotsu-kubun'},
    {id:'w7',label:'鉄骨の製作・加工から組立てまで一貫',t:'kou',why:'鉄骨の製作・加工から組立てまでを一貫して請けるのは、鋼構造物工事の「鉄骨工事」です。',more:'tekkotsu-kubun'},
    {id:'w8',label:'鉄塔・橋梁・タンク・水門扉',t:'kou',why:'鉄塔工事、橋梁工事、貯蔵用タンク設置工事、水門等の門扉設置工事は、鋼構造物工事の例示に入っています。'},
    {id:'w9',label:'掘削・盛土・くい打ち・コンクリート打設',t:'tobi',why:'土工事、くい工事、コンクリート工事は、とび・土工・コンクリート工事に当たります。'},
    {id:'w10',label:'配管・ダクト・設備の保温・保冷',t:'netsu',why:'冷暖房設備や動力設備、化学工業などの設備を熱絶縁する工事は、熱絶縁工事に当たります。配管そのものを敷設する工事は管工事です。'},
    {id:'w11',label:'ウレタン吹付け断熱',t:'netsu',why:'ウレタン吹付け断熱工事は、熱絶縁工事の例示に入っています。'},
    {id:'w12',label:'プラント設備・コンベア・昇降機の据付け',t:'kikai',why:'プラント設備工事や運搬機器設置工事は、機械器具設置工事の例示です。ただし、現場での組立てを伴うことが条件で、完成品を据え付けるだけならとび・土工です。電気・管など専門の工事に当たる機器はそちらに区分されます。',more:'kikai-toriniku'},
    {id:'w13',label:'立体駐車設備・集塵機・舞台装置',t:'kikai',why:'立体駐車設備工事、集塵機器設置工事、舞台装置設置工事は、機械器具設置工事の例示に入っています。'},
    {id:'w14',label:'空調機・給排水・ガス配管',t:'kan',why:'冷暖房や給排水、ガス管の配管工事は管工事です。当事務所でもご相談いただけますが、このサイトでは詳しく扱っていません。'},
    {id:'w15',label:'建物・工作物の解体',t:'kai',why:'工作物の解体工事は、平成28年6月から独立した「解体工事業」です。500万円以上（税込）の解体工事を請けるには、解体工事業の許可が必要です。500万円未満の解体工事だけを請ける場合も、解体工事業の登録が必要です（土木工事業・建築工事業・解体工事業の許可がある場合を除きます）。'}
  ];
  window.__WORKS = WORKS; window.__TRADES = T;

  function badge(t){ return '<span class="code" aria-hidden="true">'+t.code+'</span>'; }
  function render(el, w){
    var t = T[w.t];
    var links = '';
    if (t.slug) links += '<a href="'+LINK(t.slug)+'">'+t.name+'の要件を見る</a>';
    if (w.more) links += (links?'　':'')+'<a href="'+LINK(w.more)+'">関連する解説を読む</a>';
    el.innerHTML = '<div class="row">'+badge(t)+'<div><strong>'+t.name+'</strong>'+
      '<p>'+w.why+'</p><p>'+links+'</p></div></div>';
  }

  // quick judge (top page)
  document.querySelectorAll('[data-judge]').forEach(function(box){
    var chips = box.querySelector('.chips'), out = box.querySelector('.result');
    WORKS.forEach(function(w){
      var b = document.createElement('button');
      b.type='button'; b.className='chip'; b.textContent=w.label; b.setAttribute('aria-pressed','false');
      b.addEventListener('click',function(){
        chips.querySelectorAll('.chip').forEach(function(c){c.setAttribute('aria-pressed','false')});
        b.setAttribute('aria-pressed','true'); render(out,w);
        var slot=document.querySelector('[data-slot]');
        if(slot){ slot.textContent=T[w.t].name; slot.classList.remove('empty'); slot.classList.add('filled'); }
      });
      chips.appendChild(b);
    });
  });

  // full diagnosis
  var wiz = document.querySelector('[data-wizard]');
  if (wiz){
    var sel = {work:null, tech:null, mgmt:null, money:null};
    var workBox = wiz.querySelector('[data-q="work"]');
    WORKS.forEach(function(w){
      var b=document.createElement('button'); b.type='button'; b.className='chip'; b.textContent=w.label; b.setAttribute('aria-pressed','false');
      b.addEventListener('click',function(){
        workBox.querySelectorAll('.chip').forEach(function(c){c.setAttribute('aria-pressed','false')});
        b.setAttribute('aria-pressed','true'); sel.work=w; show();
      });
      workBox.appendChild(b);
    });
    wiz.querySelectorAll('[data-q]:not([data-q="work"]) .chip').forEach(function(b){
      b.addEventListener('click',function(){
        var g=b.closest('[data-q]');
        g.querySelectorAll('.chip').forEach(function(c){c.setAttribute('aria-pressed','false')});
        b.setAttribute('aria-pressed','true'); sel[g.getAttribute('data-q')]=b.getAttribute('data-v'); show();
      });
    });
    var out = wiz.querySelector('[data-out]');
    function line(v, ok, ng, q){ return v==='y'?'<li class="ok">'+ok+'</li>':v==='n'?'<li class="ng">'+ng+'</li>':'<li class="q">'+q+'</li>'; }
    function show(){
      if(!sel.work||!sel.tech||!sel.mgmt||!sel.money){ out.innerHTML='<p class="note">すべての質問に答えると、ここに結果が出ます。</p>'; return; }
      var t=T[sel.work.t];
      var techTxt = {
        q:'業種に合う国家資格をお持ちなら、営業所技術者の要件は資格で満たせる見込みです。資格と業種の組み合わせを確認します。',
        g:'指定学科の卒業と実務経験で証明する道です。卒業証明書と、業種に合う工事の実務経験の資料が必要です。',
        k:'施工管理の検定の合格と、その後の実務経験（1級は3年以上、2級は5年以上）で証明する道です。使える検定の種目は、業種ごとに決まっています。電気工事・管工事・鋼構造物工事には、この道がありません。検定の種目と業種の組み合わせを確認します。',
        e:'10年以上の実務経験で証明する道です。請求書や注文書などで期間を切れ目なく示す必要があり、準備に時間がかかります。',
        n:'営業所技術者の条件がまだ見えていません。資格・学歴・経験のどれで満たせるか、最初に一緒に確認しましょう。'
      }[sel.tech];
      var techCls = sel.tech==='n'?'ng':(sel.tech==='q'?'ok':'q');
      out.innerHTML = '<div class="verdict"><div class="row" style="display:flex;gap:14px">'+badge(t)+
        '<div><h3>'+t.name+'の許可が候補です</h3><p class="note">'+sel.work.why+'</p></div></div>'+
        '<ul class="check">'+
        line(sel.mgmt,'経営業務の管理体制：5年以上の経営経験があり、満たせる見込みです。','経営業務の管理体制：経験が5年に届かない場合でも、役員の構成などで満たせることがあります。','経営業務の管理体制：経験の期間と証明書類を確認します。')+
        '<li class="'+techCls+'">営業所技術者：'+techTxt+'</li>'+
        line(sel.money,'財産的基礎：自己資本500万円以上で、一般建設業の基準を満たす見込みです。','財産的基礎：自己資本が足りない場合も、500万円以上の資金調達能力（預金残高証明など）で満たせることがあります。','財産的基礎：直近の決算書か、預金残高証明で確認します。')+
        '</ul><p class="note">この結果は目安です。実際の判断は、営業所のある府県の手引きと書類で行います。</p>'+
        '<p class="btns"><a class="btn" href="'+LINK('contact')+'">この結果で相談する</a>'+(t.slug?'<a class="btn ghost" href="'+LINK(t.slug)+'">'+t.name+'の解説</a>':'')+'</p></div>';
    }
    show();
  }

  // contact form (no backend yet)
  document.querySelectorAll('form[data-contact]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var m=f.querySelector('[data-msg]'), btn=f.querySelector('button[type=submit]');
      if(location.protocol==='file:'||!window.fetch){ m.textContent='プレビューでは送信できません。公開後のサイトでお試しください。'; return; }
      btn.disabled=true; m.textContent='送信しています…';
      fetch(f.action,{method:'POST',body:new FormData(f),headers:{'X-Requested-With':'fetch'}})
        .then(function(r){return r.json();})
        .then(function(d){
          if(d.ok){ f.reset(); m.textContent='お申し込みを受け付けました。1営業日以内にご連絡します。お急ぎの方はお電話（079-451-7325）でどうぞ。'; }
          else { m.textContent=d.error||'送信できませんでした。お電話（079-451-7325）かメール（sougyousoudan512@gmail.com）でご連絡ください。'; btn.disabled=false; }
        })
        .catch(function(){ m.textContent='送信できませんでした。お電話（079-451-7325）かメール（sougyousoudan512@gmail.com）でご連絡ください。'; btn.disabled=false; });
    });
  });
})();
(function(){
  var today=new Date(); today.setHours(0,0,0,0);
  document.querySelectorAll('[data-deadline]').forEach(function(el){
    var d=new Date(el.getAttribute('data-deadline')+'T00:00:00');
    var n=Math.round((d-today)/86400000);
    var s=document.createElement('span'); s.className='left';
    if(n<0){s.textContent='受付終了';s.classList.add('closed');}
    else if(n===0){s.textContent='本日締切';s.classList.add('soon');}
    else{s.textContent='あと'+n+'日'; if(n<=14)s.classList.add('soon');}
    el.appendChild(document.createElement('br')); el.appendChild(s);
  });
})();
