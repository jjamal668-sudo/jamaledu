/* منصة جمال — <jm-art src="img/art/x.svg">: يعرض الرسمة داخل الصفحة لتتحرك على كل المتصفحات،
   ويوقف حركتها وهي خارج الشاشة حتى لا تستهلك البطارية */
(function(){
  if(!window.customElements || customElements.get('jm-art')){ return; }
  var C = {}, io = window.IntersectionObserver ? new IntersectionObserver(function(es){ es.forEach(function(e){ e.target.see(e.isIntersecting); }); }, { rootMargin:'160px' }) : null;
  function load(u){ return C[u] || (C[u] = fetch(u).then(function(r){ if(!r.ok){ throw r.status; } return r.text(); }).catch(function(){ delete C[u]; return ''; })); }
  function Art(){ var o = Reflect.construct(HTMLElement, [], Art); o.r = o.attachShadow({ mode:'open' }); o.r.innerHTML = '<style>:host{display:inline-block;aspect-ratio:5/4}:host([wide]){aspect-ratio:8/5}svg{display:block;width:100%;height:100%}:host([off]) *{animation-play-state:paused!important}</style><div style="display:contents"></div>'; return o; }
  Art.prototype = Object.create(HTMLElement.prototype); Art.prototype.constructor = Art; Object.setPrototypeOf(Art, HTMLElement);
  Art.observedAttributes = ['src'];
  Art.prototype.connectedCallback = function(){ this.setAttribute('aria-hidden', 'true'); if(io){ io.observe(this); } else { this.see(true); } };
  Art.prototype.disconnectedCallback = function(){ if(io){ io.unobserve(this); } };
  Art.prototype.attributeChangedCallback = function(){ this.u = ''; if(this.on){ this.draw(); } };
  Art.prototype.see = function(v){ this.on = v; if(v){ this.removeAttribute('off'); this.draw(); } else { this.setAttribute('off', ''); } };
  Art.prototype.draw = function(){ var me = this, u = me.getAttribute('src'); if(!u || me.u === u){ return; } me.u = u; load(u).then(function(t){ if(!t){ me.u = ''; return; } if(me.u !== u){ return; } var b = me.r.lastElementChild; b.innerHTML = t; var s = b.querySelector('svg'); if(s && me.hasAttribute('wide')){ s.setAttribute('preserveAspectRatio', 'xMidYMid slice'); } }); };
  customElements.define('jm-art', Art);
})();
