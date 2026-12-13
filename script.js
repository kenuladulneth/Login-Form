const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const login=$('#login'),reg=$('#register'),ok=$('#ok'),pill=$('#pill'),tabs=$('#tabs');
function show(v){
  [login,reg,ok].forEach(e=>e.classList.add('hidden'));
  const el=v==='register'?reg:v==='ok'?ok:login;
  el.classList.remove('hidden');el.style.animation='none';el.offsetWidth;el.style.animation='';
  const r=v==='register';
  tabs.classList.toggle('hidden',v==='ok');
  pill.style.transform=r?'translateX(100%)':'translateX(0)';
  $('#tLogin').style.color=r?'var(--muted)':'#fff';$('#tReg').style.color=r?'#fff':'var(--muted)';
  if(v!=='ok'){$('#title').textContent=r?'Create account':'Welcome back';
    $('#sub').textContent=r?'Join us – it only takes a minute':'Sign in to continue to your account';}
  try{if(v!=='ok')history.replaceState(null,'','#'+(r?'register':'login'))}catch(e){}
}
$('#tLogin').onclick=()=>show('login');$('#tReg').onclick=()=>show('register');
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const h=a.getAttribute('href');if(h==='#login'||h==='#register'){e.preventDefault();show(h.slice(1))}else e.preventDefault()}));
$('#back').onclick=()=>show('login');
addEventListener('hashchange',()=>show(location.hash==='#register'?'register':'login'));
$$('.eye').forEach(b=>b.onclick=()=>{const i=$('#'+b.dataset.t);const h=i.type==='password';i.type=h?'text':'password';b.textContent=h?'🙈':'👁'});

function err(input,text){const f=input.closest('.field');f.classList.toggle('err',!!text);f.querySelector('.msg').textContent=text||'';
  if(text){f.classList.remove('shake');f.offsetWidth;f.classList.add('shake')}return !text}
const mail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function score(p){let s=0;if(p.length>=8)s++;if(/[A-Z]/.test(p)&&/[a-z]/.test(p))s++;if(/\d/.test(p))s++;if(/[^\w\s]/.test(p))s++;return s}
$('#rp').addEventListener('input',e=>{const s=score(e.target.value),c=['#ef4444','#f97316','#eab308','#22c55e'];
  $$('.s').forEach((b,i)=>b.style.background=i<s?c[s-1]:'rgba(255,255,255,.15)');
  $('#sl').textContent=e.target.value?['Too weak','Weak','Good','Strong'][Math.max(s-1,0)]:'Use 8+ characters with numbers & symbols'});
$$('input').forEach(i=>i.addEventListener('input',()=>{const f=i.closest('.field');if(f&&f.classList.contains('err'))err(i,'')}));

function fake(form,done){
  const b=form.querySelector('.btn'),t=b.innerHTML;b.disabled=true;b.innerHTML='<div class="spinner"></div><span>Please wait…</span>';
  setTimeout(()=>{b.disabled=false;b.innerHTML=t;done()},1400);
}
login.addEventListener('submit',e=>{e.preventDefault();
  const a=err($('#le'),mail($('#le').value)?'':'Enter a valid email');
  const b=err($('#lp'),$('#lp').value.length>=6?'':'Password must be at least 6 characters');
  if(a&&b)fake(login,()=>{$('#okt').textContent='Login successful';$('#oks').textContent='Welcome back, '+$('#le').value.split('@')[0]+'!';show('ok');login.reset()});
});
reg.addEventListener('submit',e=>{e.preventDefault();
  const r=[err($('#rn'),$('#rn').value.trim().length>=2?'':'Please enter your name'),
    err($('#re'),mail($('#re').value)?'':'Enter a valid email'),
    err($('#rp'),score($('#rp').value)>=2&&$('#rp').value.length>=8?'':'Use 8+ characters with letters and numbers'),
    err($('#rc'),$('#rc').value&&$('#rc').value===$('#rp').value?'':'Passwords do not match')];
  const t=$('#rt').checked;$('#rtm').textContent=t?'':'Please accept the terms';
  if(r.every(Boolean)&&t)fake(reg,()=>{$('#okt').textContent='Account created';$('#oks').textContent='Welcome, '+$('#rn').value.trim()+'! You can now sign in.';show('ok');reg.reset();$$('.s').forEach(b=>b.style.background='')});
});
show(location.hash==='#register'?'register':'login');
