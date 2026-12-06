const menuSeed = [
  {id:'bud',name:'Budweiser Long Neck',category:'Bebidas',price:'R$ 10,00',description:'Cerveja long neck.',photo:''},
  {id:'heineken',name:'Heineken Long Neck',category:'Bebidas',price:'R$ 12,00',description:'Cerveja long neck.',photo:''},
  {id:'heineken-zero',name:'Heineken Zero LN',category:'Bebidas',price:'R$ 12,00',description:'Cerveja sem álcool.',photo:''},
  {id:'nattos-300',name:'Chopp Nattos · 300 ml',category:'Chopp',price:'R$ 8,00',description:'',photo:''},
  {id:'nattos-500',name:'Chopp Nattos · 500 ml',category:'Chopp',price:'R$ 10,00',description:'',photo:''},
  {id:'nattos-15',name:'Torre Nattos · 1,5 L',category:'Chopp',price:'R$ 32,00',description:'',photo:''},
  {id:'nattos-25',name:'Torre Nattos · 2,5 L',category:'Chopp',price:'R$ 52,00',description:'',photo:''},
  {id:'vinho-300',name:'Chopp de Vinho · 300 ml',category:'Chopp',price:'R$ 9,00',description:'',photo:''},
  {id:'vinho-500',name:'Chopp de Vinho · 500 ml',category:'Chopp',price:'R$ 14,00',description:'',photo:''},
  {id:'vinho-15',name:'Torre de Vinho · 1,5 L',category:'Chopp',price:'R$ 44,00',description:'',photo:''},
  {id:'vinho-25',name:'Torre de Vinho · 2,5 L',category:'Chopp',price:'R$ 72,00',description:'',photo:''},
  {id:'brahma-300',name:'Chopp Brahma · 300 ml',category:'Chopp',price:'R$ 9,00',description:'',photo:''},
  {id:'brahma-500',name:'Chopp Brahma · 500 ml',category:'Chopp',price:'R$ 14,00',description:'',photo:''},
  {id:'brahma-15',name:'Torre Brahma · 1,5 L',category:'Chopp',price:'R$ 44,00',description:'',photo:''},
  {id:'brahma-25',name:'Torre Brahma · 2,5 L',category:'Chopp',price:'R$ 72,00',description:'',photo:''},
  {id:'cozumel',name:'Cozumel',category:'Bebidas',price:'R$ 10,00',description:'',photo:''},
  {id:'caipirinha',name:'Caipirinha',category:'Bebidas',price:'R$ 10,00',description:'',photo:''},
  {id:'caipiroska',name:'Caipiroska',category:'Bebidas',price:'R$ 12,00',description:'',photo:''},
  {id:'gin',name:'Gin Tônica',category:'Bebidas',price:'R$ 22,00',description:'',photo:''},
  {id:'smirnoff',name:'Smirnoff Ice',category:'Bebidas',price:'R$ 12,00',description:'',photo:''},
  {id:'redbull',name:'Red Bull · 275 ml',category:'Bebidas',price:'R$ 15,00',description:'',photo:''},
  {id:'extra-power',name:'Extra Power · 475 ml',category:'Bebidas',price:'R$ 15,00',description:'',photo:''},
  {id:'red-label',name:'Red Label',category:'Bebidas',price:'R$ 15,00',description:'Dose.',photo:''},
  {id:'black-label',name:'Black Label',category:'Bebidas',price:'R$ 18,00',description:'Dose.',photo:''},
  {id:'passaporte',name:'Passaporte',category:'Bebidas',price:'R$ 10,00',description:'Dose.',photo:''},
  {id:'conhaque',name:'Conhaque',category:'Bebidas',price:'R$ 5,00',description:'Dose.',photo:''},
  {id:'tequila',name:'Tequila',category:'Bebidas',price:'R$ 15,00',description:'Dose.',photo:''},
  {id:'cachaca',name:'Cachaça',category:'Bebidas',price:'R$ 5,00',description:'Dose.',photo:''},
  {id:'campari',name:'Campari',category:'Bebidas',price:'R$ 10,00',description:'Dose.',photo:''},
  {id:'vodka',name:'Vodka',category:'Bebidas',price:'R$ 6,00',description:'Dose.',photo:''},
  {id:'preparo',name:'Preparo',category:'Bebidas',price:'R$ 3,00',description:'',photo:''},
  {id:'bolinho-bacalhau',name:'Bolinho de Bacalhau',category:'Porções',price:'R$ 45,00',description:'',photo:'',ingredientDescription:'Bolinhos à base de bacalhau.'},
  {id:'meio-bolinho',name:'½ Bolinho de Bacalhau',category:'Porções',price:'R$ 25,00',description:'',photo:'',ingredientDescription:'Porção menor de bolinhos à base de bacalhau.'},
  {id:'disco-costela',name:'Disco de Costela',category:'Porções',price:'R$ 40,00',description:'',photo:'',ingredientDescription:'Disco à base de costela.'},
  {id:'pao-alho',name:'Pão de Alho',category:'Porções',price:'R$ 15,00',description:'',photo:'',ingredientDescription:'Pão temperado com alho.'},
  {id:'calabresa',name:'Calabresa',category:'Porções',price:'R$ 25,00',description:'',photo:'',ingredientDescription:'Porção de calabresa.'},
  {id:'torresmo',name:'Torresmo (Pururuca)',category:'Porções',price:'R$ 25,00',description:'',photo:'',ingredientDescription:'Porção de torresmo pururuca.'},
  {id:'batata',name:'Batata Frita',category:'Porções',price:'R$ 25,00',description:'',photo:'',ingredientDescription:'Porção de batatas fritas.'},
  {id:'meia-batata',name:'½ Batata Frita',category:'Porções',price:'R$ 15,00',description:'',photo:'',ingredientDescription:'Meia porção de batatas fritas.'},
  {id:'fritas-especial',name:'Fritas Especial',category:'Porções',price:'R$ 40,00',description:'',photo:'',ingredientDescription:'Fritas com cheddar e crispy.'},
  {id:'meia-fritas',name:'½ Fritas Especial',category:'Porções',price:'R$ 25,00',description:'',photo:'',ingredientDescription:'Meia porção de fritas com cheddar e crispy.'},
  {id:'isca-frango',name:'Isca de Frango Empanado',category:'Porções',price:'R$ 40,00',description:'',photo:'',ingredientDescription:'Iscas de frango empanadas.'},
  {id:'bolinho-carne',name:'Bolinho de Carne',category:'Porções',price:'R$ 40,00',description:'',photo:'',ingredientDescription:'Bolinho à base de carne.'},
  {id:'file-tilapia',name:'Filé de Tilápia',category:'Porções',price:'R$ 60,00',description:'',photo:'',ingredientDescription:'Filé de tilápia.'},
  {id:'abacaxi-hortela',name:'Abacaxi com Hortelã',category:'Bebidas',price:'R$ 10,00',description:'Suco.',photo:''},
  {id:'maracuja',name:'Maracujá',category:'Bebidas',price:'R$ 10,00',description:'Suco.',photo:''},
  {id:'acerola',name:'Acerola',category:'Bebidas',price:'R$ 10,00',description:'Suco.',photo:''},
  {id:'uva',name:'Uva',category:'Bebidas',price:'R$ 10,00',description:'Suco.',photo:''},
  {id:'morango',name:'Morango',category:'Bebidas',price:'R$ 10,00',description:'Suco.',photo:''},
  {id:'coca',name:'Coca-Cola Lata',category:'Bebidas',price:'R$ 8,00',description:'',photo:''},
  {id:'coca-zero',name:'Coca-Cola Zero Lata',category:'Bebidas',price:'R$ 8,00',description:'',photo:''},
  {id:'guarana',name:'Guaraná Lata',category:'Bebidas',price:'R$ 8,00',description:'',photo:''},
  {id:'tonica',name:'Água Tônica',category:'Bebidas',price:'R$ 8,00',description:'',photo:''},
  {id:'agua-sem-gas',name:'Água sem Gás',category:'Bebidas',price:'R$ 3,00',description:'',photo:''},
  {id:'agua-com-gas',name:'Água com Gás',category:'Bebidas',price:'R$ 5,00',description:'',photo:''},
  {id:'salaminho',name:'Salaminho',category:'Frios e extras',price:'R$ 25,00',description:'',photo:''},
  {id:'azeitona',name:'Azeitona',category:'Frios e extras',price:'R$ 12,00',description:'',photo:''},
  {id:'gelo-limao',name:'Gelo e Limão',category:'Frios e extras',price:'R$ 2,00',description:'',photo:''},
  {id:'amendoim',name:'Amendoim',category:'Frios e extras',price:'R$ 2,00',description:'',photo:''}
];
const menuKey='chopp070-demo-menu-v1';
const bannerKey='chopp070-demo-banners-v1';
const getMenu=()=>{try{const saved=JSON.parse(localStorage.getItem(menuKey));return saved?saved.map(item=>({...menuSeed.find(seed=>seed.id===item.id),...item})):structuredClone(menuSeed)}catch{return structuredClone(menuSeed)}};
const saveMenu=(items)=>localStorage.setItem(menuKey,JSON.stringify(items));
const toast=(message)=>{const el=document.getElementById('toast');if(!el)return;el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3000)};// Official social destinations and inline transparent icons for dark and yellow surfaces.
const socialUrls={facebook:'https://www.facebook.com/profile.php?id=61577947887152',instagram:'https://www.instagram.com/chopp070/',whatsapp:'https://wa.me/5562999507504'};
const socialSvgs={
 facebook:'<svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13.55 21v-7.42h2.49l.37-2.89h-2.86V8.84c0-.84.23-1.41 1.43-1.41h1.53V4.84c-.26-.04-1.16-.11-2.21-.11-2.19 0-3.69 1.34-3.69 3.8v2.12H8.13v2.89h2.48V21h2.94Z"/></svg>',
 instagram:'<svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.7" cy="6.6" r="1.1" fill="currentColor"/></svg>',
 whatsapp:'<svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.4 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-4.7A8.4 8.4 0 1 1 20.4 11.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 7.8c-.3.4-.7 1.1-.6 2.1.1 1.1.9 2.3 2.1 3.6 1.2 1.2 2.5 2 3.6 2.1 1 .1 1.7-.3 2.1-.7l.7-1.2-2.5-1.3-.9 1.1c-.7-.3-1.6-1-2.4-1.8-.8-.8-1.4-1.7-1.7-2.4l1.1-.9-1.3-2.5L8 7.8Z" fill="currentColor"/></svg>'
};
const syncSocialIcons=(root=document)=>{
 const elements=[];
 if(root.matches?.('a,.feed-tile span'))elements.push(root);
 elements.push(...(root.querySelectorAll?.('a,.feed-tile span')||[]));
 elements.forEach(el=>{
  const label=(el.textContent||'').trim().toLowerCase();
  const href=(el.getAttribute?.('href')||'').toLowerCase();
  let type=el.dataset.socialIcon||'';
  if(el.matches('a')&&!el.matches('.feed-tile')&&(el.dataset.config==='facebook'||label==='facebook'))type='facebook';
  else if(el.matches('a')&&!el.matches('.feed-tile')&&(el.dataset.config==='instagram'||label==='instagram'))type='instagram';
  else if(el.matches('a')&&!el.matches('.feed-tile')&&(label.includes('whatsapp')||href.includes('wa.me')||href.startsWith('tel:')))type='whatsapp';
  else if(el.matches('.feed-tile span')&&label.startsWith('instagram'))type='instagram';
  if(!socialSvgs[type])return;
  if(el.matches('a')){
   if(type==='facebook'||(el.dataset.config&&(!href||href==='#'))||(type==='whatsapp'&&href==='#'))el.href=socialUrls[type];
   if(type==='facebook'||type==='instagram'||href.includes('wa.me')||href==='#'){el.target='_blank';el.rel='noopener';}
  }
  el.dataset.socialIcon=type;
  if(!el.querySelector(':scope > .social-icon'))el.insertAdjacentHTML('afterbegin',socialSvgs[type]);
 });
};
syncSocialIcons();
new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===1)syncSocialIcons(node)}))).observe(document.body,{childList:true,subtree:true});
document.querySelectorAll('[data-config]').forEach(a=>a.addEventListener('click',e=>{if(a.getAttribute('href')==='#'){e.preventDefault();toast('O link oficial do Facebook será inserido após confirmação.')}}));

document.querySelectorAll('.menu-toggle').forEach(btn=>btn.addEventListener('click',()=>{const nav=document.querySelector('.main-nav');const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));btn.textContent=open?'×':'☰'}));

const contactForm=document.getElementById('contactForm');
if(contactForm)contactForm.addEventListener('submit',e=>{e.preventDefault();document.getElementById('formNote').textContent='Demonstração: o formulário ainda não está conectado ao e-mail.';toast('MENSAGEM ENVIADA · RETORNAREMOS EM BREVE.');contactForm.reset()});

const slides=[
 {title:'Um brinde<br><em>à alegria.</em>',copy:'Chopp gelado, petiscos para compartilhar e bons momentos para guardar.',image:'assets/hero-cachaca.jpg'},
 {title:'Petisco bom<br><em>pede mesa.</em>',copy:'Sabores da casa para dividir com quem faz o momento valer.',image:'assets/food-sharing.jpg'},
 {title:'A alegria<br><em>é por conta.</em>',copy:'Reúna a turma, escolha seu chopp e brinde sem pressa.',image:'assets/chopp-glass.jpg'}
];
let slideIndex=0;
const paintSlide=(idx)=>{slideIndex=(idx+slides.length)%slides.length;const s=slides[slideIndex];const title=document.getElementById('heroTitle');if(!title)return;title.innerHTML=s.title;document.getElementById('heroCopy').textContent=s.copy;let saved=[];try{saved=JSON.parse(localStorage.getItem(bannerKey)||'[]')}catch{}document.getElementById('heroImage').src=saved.length?saved[slideIndex%saved.length]:s.image;document.querySelectorAll('.slide-dot').forEach((d,i)=>d.classList.toggle('active',i===slideIndex));};
const dots=document.getElementById('slideDots');
if(dots){dots.innerHTML=slides.map((_,i)=>`<button class="slide-dot ${i===0?'active':''}" aria-label="Mostrar destaque ${i+1}" data-slide="${i}"></button>`).join('');dots.addEventListener('click',e=>{const b=e.target.closest('[data-slide]');if(b)paintSlide(Number(b.dataset.slide))});document.getElementById('slidePrev').addEventListener('click',()=>paintSlide(slideIndex-1));document.getElementById('slideNext').addEventListener('click',()=>paintSlide(slideIndex+1));setInterval(()=>paintSlide(slideIndex+1),6500);}

const bannerDialog=document.getElementById('bannerDialog');
if(bannerDialog){const fileInput=document.getElementById('bannerFiles');const preview=document.getElementById('bannerPreview');let picked=[];fileInput.addEventListener('change',()=>{picked=[...fileInput.files].slice(0,5);preview.innerHTML='';picked.forEach(file=>{const img=document.createElement('img');img.src=URL.createObjectURL(file);img.alt='Prévia do novo banner';preview.appendChild(img)})});document.getElementById('openBannerEditor').addEventListener('click',()=>bannerDialog.showModal());document.getElementById('saveBanners').addEventListener('click',()=>{if(!picked.length){toast('Selecione pelo menos uma imagem.');return}Promise.all(picked.map(f=>new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.readAsDataURL(f)}))).then(images=>{localStorage.setItem(bannerKey,JSON.stringify(images));paintSlide(slideIndex);toast('Banners salvos nesta demonstração.');bannerDialog.close()})});}

const listing=document.getElementById('menuListing');
if(listing){let activeCategory='Todos';let editingId=null;let isEditing=false;const tabs=document.getElementById('menuTabs');const categoryPhotos={Chopp:'assets/chopp-glass.jpg',Bebidas:'assets/cachaca-beer.jpg','Porções':'assets/food-sharing.jpg','Frios e extras':'assets/food-calabresa.jpg'};const itemPhotos={'bolinho-bacalhau':'assets/food-bolinho.jpg','meio-bolinho':'assets/food-bolinho.jpg',batata:'assets/food-fritas.jpg','meia-batata':'assets/food-fritas.jpg','fritas-especial':'assets/food-fritas.jpg','meia-fritas':'assets/food-fritas.jpg',torresmo:'assets/food-torresmo.jpg','file-tilapia':'assets/food-tilapia.jpg',calabresa:'assets/food-calabresa.jpg'};
 const categoryOrder=['Chopp','Bebidas','Porções','Frios e extras'];const categoryIds={'Chopp':'menu-chopp','Bebidas':'menu-bebidas','Porções':'menu-porcoes','Frios e extras':'menu-frios'};const categoryOptions=[['Todos','Tudo'],...categoryOrder.map(category=>[category,category])];const jumpMenu=()=>'<div class="menu-toolbar category-jump-toolbar" aria-label="Navegação do cardápio"><div class="menu-tabs">'+categoryOptions.map(([value,label])=>'<button type="button" data-category="'+escapeHtml(value)+'" class="'+(activeCategory===value?'active':'')+'">'+escapeHtml(label)+'</button>').join('')+'</div></div>';const renderItem=item=>{const photo=item.photo||itemPhotos[item.id]||categoryPhotos[item.category]||'assets/food-sharing.jpg';return '<article class="menu-item"><div class="item-image"><img src="'+photo+'" alt="Foto ilustrativa de '+escapeHtml(item.name)+'" loading="lazy"><span class="photo-tag">FOTO ILUSTRATIVA</span></div><div class="item-copy"><div class="item-copy-head"><h3>'+escapeHtml(item.name)+'</h3><span class="item-price">'+escapeHtml(item.price)+'</span></div>'+(item.description?'<p>'+escapeHtml(item.description)+'</p>':'')+(item.category==='Porções'&&item.ingredientDescription?'<p class="ingredient-description">'+escapeHtml(item.ingredientDescription)+'</p>':'')+'<span class="item-category">'+escapeHtml(item.category)+'</span>'+(isEditing?'<div class="item-controls"><button data-edit="'+escapeHtml(item.id)+'">Editar</button><button data-delete="'+escapeHtml(item.id)+'">Excluir</button></div>':'')+'</div></article>'};const render=()=>{const allItems=getMenu();listing.innerHTML=categoryOrder.map(category=>{const items=allItems.filter(item=>item.category===category);if(!items.length)return '';const id=categoryIds[category];return '<section class="menu-category-section" id="'+id+'" aria-labelledby="'+id+'-title"><h2 class="menu-category-title" id="'+id+'-title">'+escapeHtml(category)+'</h2><div class="menu-category-grid">'+items.map(renderItem).join('')+'</div></section>'+jumpMenu()}).join('')||'<p class="empty-state">Nenhum item no cardápio.</p>';};
 const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const activateMenuSection=category=>{activeCategory=category;document.querySelectorAll('#menuTabs [data-category],#menuListing .category-jump-toolbar [data-category]').forEach(button=>button.classList.toggle('active',button.dataset.category===category));const target=category==='Todos'?listing:document.getElementById(categoryIds[category]);target?.scrollIntoView({behavior:'smooth',block:'start'})};tabs.addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b)activateMenuSection(b.dataset.category)});
 listing.addEventListener('click',e=>{const jump=e.target.closest('.category-jump-toolbar [data-category]');if(jump){activateMenuSection(jump.dataset.category);return}const del=e.target.closest('[data-delete]');if(del){saveMenu(getMenu().filter(x=>x.id!==del.dataset.delete));render();renderEditorControls();toast('Item removido da demonstração.');return}const edit=e.target.closest('[data-edit]');if(edit){const item=getMenu().find(x=>x.id===edit.dataset.edit);if(!item)return;editingId=item.id;document.getElementById('itemName').value=item.name;document.getElementById('itemCategory').value=item.category;document.getElementById('itemPrice').value=item.price;document.getElementById('itemDescription').value=item.description;document.getElementById('addItem').innerHTML='Salvar alterações';document.getElementById('itemName').focus();toast('Edite os campos e salve as alterações.')}});
 const adminDialog=document.getElementById('adminDialog');const loginStage=document.getElementById('loginStage');const editorStage=document.getElementById('editorStage');document.getElementById('openAdmin').addEventListener('click',()=>adminDialog.showModal());
 document.getElementById('demoLogin').addEventListener('click',()=>{const ok=document.getElementById('demoUser').value==='demo'&&document.getElementById('demoPass').value==='070';if(!ok){document.getElementById('loginError').textContent='Usuário ou senha de demonstração inválidos.';return}document.getElementById('loginError').textContent='';loginStage.hidden=true;editorStage.hidden=false;isEditing=true;render();renderEditorControls()});
 document.getElementById('demoLogout').addEventListener('click',()=>{loginStage.hidden=false;editorStage.hidden=true;isEditing=false;editingId=null;render()});
 const renderEditorControls=()=>{const button=document.getElementById('openAdmin');button.innerHTML=isEditing?'✓ Modo de edição <span>DEMO</span>':'⚙ Editar cardápio <span>DEMO</span>';};
 let newImage='';document.getElementById('itemImage').addEventListener('change',e=>{const file=e.target.files[0];if(!file){newImage='';return}const r=new FileReader();r.onload=()=>{newImage=r.result};r.readAsDataURL(file)});
 document.getElementById('addItem').addEventListener('click',()=>{const name=document.getElementById('itemName').value.trim(),price=document.getElementById('itemPrice').value.trim();if(!name||!price){toast('Preencha o nome e o preço.');return}const items=getMenu();const item={id:editingId||`demo-${Date.now()}`,name,category:document.getElementById('itemCategory').value,price,description:document.getElementById('itemDescription').value.trim(),ingredientDescription:items.find(x=>x.id===editingId)?.ingredientDescription||'',photo:newImage};if(editingId){const index=items.findIndex(x=>x.id===editingId);if(index>=0){if(!newImage)item.photo=items[index].photo;items[index]=item}}else items.push(item);saveMenu(items);['itemName','itemPrice','itemDescription','itemImage'].forEach(id=>document.getElementById(id).value='');newImage='';editingId=null;document.getElementById('addItem').innerHTML='Adicionar item <span>＋</span>';render();renderEditorControls();toast('Cardápio atualizado nesta demonstração.')});
 document.getElementById('resetMenu').addEventListener('click',()=>{localStorage.removeItem(menuKey);activeCategory='Todos';document.querySelectorAll('#menuTabs [data-category],#menuListing .category-jump-toolbar [data-category]').forEach(x=>x.classList.toggle('active',x.dataset.category==='Todos'));render();toast('Cardápio demonstrativo restaurado.')});
 render();}
