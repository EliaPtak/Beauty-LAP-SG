(function(){
  var PHONE='41782332427';
  var services=[
    {cat:'koerper',name:'Madero Therapie / Anti Cellulite Massage',dur:'1 Std.',price:'ab CHF 90',desc:'Reduzierende und entgiftende Körpermassage.'},
    {cat:'koerper',name:'Gesicht Massage',dur:'1 Std.',price:'CHF 85',desc:'Facelifting mit Maderotherapie und Gua-Sha-Technik.'},
    {cat:'augen',name:'Lashlifting',dur:'1 Std.',price:'CHF 80',desc:'Wimpernlifting für einen schönen Augenaufschlag – ohne künstliche Wimpern.',request:true},
    {cat:'augen',name:'Browlifting',dur:'1 Std.',price:'CHF 80',desc:'Formung der Augenbrauen zur Betonung des Gesichts.',request:true},
    {cat:'augen',name:'Augenbrauen zupfen und färben',dur:'25 Min.',price:'ab CHF 25',desc:'Neuformung und Reinigung der Augenbrauen.'},
    {cat:'haende',name:'Maniküre mit Gellack',dur:'1 Std. 15 Min.',price:'ab CHF 85',desc:'Maniküre mit Gellack und Russian Maniküre.',request:true},
    {cat:'haende',name:'Gel-Nägel',dur:'1 Std. 30 Min.',price:'ab CHF 90',desc:'Russian Maniküre mit Gel für ein gleichmässiges Nagelbild.',request:true},
    {cat:'haende',name:'Mens',dur:'30 Min. – 1 Std.',price:'ab CHF 60',desc:'Pflege für Herren-Hände.'},
    {cat:'haende',name:'Express Maniküre',dur:'30 Min.',price:'CHF 55',desc:'Schnelle Handpflege.'},
    {cat:'fuesse',name:'Pediküre mit Gellack',dur:'1 Std.',price:'ab CHF 90',desc:'',request:true},
    {cat:'fuesse',name:'Pediküre & Fussmassage',dur:'1 Std. 10 Min.',price:'CHF 115',desc:'Fusspflege kombiniert mit entspannender Massage.'},
    {cat:'fuesse',name:'Pediküre ohne Lack',dur:'50 Min.',price:'CHF 80',desc:'Pediküre ohne Lackierung.'},
    {cat:'fuesse',name:'Nagelspangen / Eingewachsene Nägel',dur:'1 Std. 20 Min.',price:'CHF 120',desc:'Behandlung eingewachsener Nägel mit Nagelspangen.'},
    {cat:'haende fuesse',name:'Gellack entfernen Hände/Füsse',dur:'20 Min.',price:'CHF 30',desc:'Entfernung von Gellack an Händen oder Füssen.'},
    {cat:'haende fuesse',name:'Nagel Reparatur (pro Nagel)',dur:'10 Min.',price:'CHF 5',desc:'Reparatur einzelner Nägel.'}
  ];
  var clock='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';

  function renderList(){
  var list=document.getElementById('list');
  if(list){
    list.innerHTML=services.map(function(s){
      var txt=encodeURIComponent('Hallo Ralu, ich möchte gerne einen Termin für "'+s.name+'" '+(s.request?'anfragen':'buchen')+'.');
      return '<div class="item" data-cat="'+s.cat+'">'+
        '<div><h4>'+s.name+'</h4>'+(s.desc?'<p>'+s.desc+'</p>':'')+'</div>'+
        '<div class="meta"><span class="price">'+s.price+'</span><span class="dur">'+clock+s.dur+'</span>'+
        '<a class="book" target="_blank" rel="noopener" href="https://wa.me/'+PHONE+'?text='+txt+'">'+(s.request?'Buchung anfragen':'Buchen')+'</a></div></div>';
    }).join('');
    var act=document.querySelector('.tab.active'); if(act&&window.blFilter) blFilter(act.dataset.cat);
  }
  }
  renderList();
  function get(o,path){return path.split('.').reduce(function(a,k){return a&&a[k]},o)}
  function applyContent(d){
    document.querySelectorAll('[data-text]').forEach(function(el){var v=get(d,el.getAttribute('data-text')); if(typeof v==='string'&&v.trim()) el.textContent=v});
    if(d.kontakt){
      if(d.kontakt.email) document.querySelectorAll('[data-mail]').forEach(function(a){a.textContent=d.kontakt.email;a.href='mailto:'+d.kontakt.email});
      if(d.kontakt.telefon){var num=d.kontakt.telefon.replace(/[^+\d]/g,'');PHONE=num.replace('+','');
        document.querySelectorAll('[data-tel]').forEach(function(a){a.textContent=d.kontakt.telefon;a.href='tel:'+num});
        document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function(a){a.href=a.href.replace(/wa\.me\/\d+/,'wa.me/'+PHONE)});}
    }
    if(d.behandlungen&&d.behandlungen.length){
      services=d.behandlungen.map(function(b){return {cat:b.kategorie,name:b.name,dur:b.dauer,price:b.preis,desc:b.beschreibung||'',request:!!b.anfrage}});
      renderList();
    }
  }
  if(location.protocol.indexOf('http')===0&&window.fetch){
    fetch('/inhalte.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(d)applyContent(d)}).catch(function(){});
  }
  window.blFilter=function(cat){
    var tabs=document.querySelectorAll('.tab'); if(!tabs.length) return;
    if(!document.querySelector('.tab[data-cat="'+cat+'"]')) cat='alle';
    tabs.forEach(function(t){t.classList.toggle('active',t.dataset.cat===cat)});
    document.querySelectorAll('.item').forEach(function(i){i.classList.toggle('hide',cat!=='alle'&&i.dataset.cat.split(' ').indexOf(cat)<0)});
  };
  document.querySelectorAll('.tab').forEach(function(t){t.addEventListener('click',function(){blFilter(t.dataset.cat)})});
  if(location.hash) blFilter(location.hash.slice(1));

  var header=document.querySelector('header');
  function onScroll(){header.classList.toggle('scrolled',window.scrollY>30)}
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  var burger=document.querySelector('.burger'),menu=document.querySelector('.menu');
  function closeMenu(){menu.classList.remove('open');burger.classList.remove('open');burger.setAttribute('aria-expanded','false');document.body.style.overflow=''}
  burger.addEventListener('click',function(){
    var open=menu.classList.toggle('open');burger.classList.toggle('open',open);
    burger.setAttribute('aria-expanded',open);document.body.style.overflow=open?'hidden':'';
  });
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu)});
  window.blCloseMenu=closeMenu;

  window.blReveal=function(root){
    var els=(root||document).querySelectorAll('.reveal:not(.in)');
    if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
    els.forEach(function(el){io.observe(el)});
  };
  blReveal();
})();
