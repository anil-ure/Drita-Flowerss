/* =========================================================
   DRITA FLOWERS — Uygulama Mantığı (v2)
   ========================================================= */
(function(){
"use strict";

/* ---------- Yardımcılar ---------- */
const IMG = id => (id.startsWith('data:') || id.startsWith('http') || id.startsWith('assets/')) ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;
const fmt = n => `${Math.round(n).toLocaleString('tr-TR')} TL`;

/* ---------- Kategori Etiketleri ---------- */
const CAT_LABELS = {
  buket:'Buketler & Güller', salon:'Saksı & Salon Bitkileri', yapay:'Yapay Çiçekler',
  aranjman:'Aranjmanlar', celenk:'Çelenk', arac:'Araç Süsleme',
  oyuncak:'Oyuncak & Hediyelik', mum:'Mumlar', cupcake:'Cupcake'
};

/* ---------- Ambalaj Tonları (fiyat farkı YOK — tamamen ücretsiz) ---------- */
const TONES = [
  {id:'pembe',   name:'Soft Pembe Tonları',         extra:0, swatchClass:'tone-pembe'},
  {id:'seftali', name:'Pastel Şeftali Tonları',      extra:0, swatchClass:'tone-seftali'},
  {id:'asil',    name:'Koyu Asil Tonlar',            extra:0, swatchClass:'tone-asil'},
  {id:'hasir',   name:'Doğal Hasır / Toprak Tonları',extra:0, swatchClass:'tone-hasir'}
];

/* ---------- Standart Renk Seçenekleri (Gül & Orkide ürünleri) ---------- */
const DEFAULT_COLORS = ['Kırmızı','Pembe','Beyaz','Sarı'];

/* ---------- Ürün Veritabanı (STRICT KATALOG) ---------- */
const PRODUCTS = [
  /* ===== BUKETLER & GÜLLER ===== */
  {id:'b1',  name:'Kırmızı Gül',            cat:'buket', price:150,  img:'assets/urunler/b1.jpg', desc:'Tutkuyu simgeleyen, birinci sınıf tek dal kırmızı gül.', tone:true},
  {id:'b2',  name:'Pembe Gül',              cat:'buket', price:200,  img:'assets/urunler/b2.jpg', desc:'Zarafeti ve inceliği temsil eden tek dal pembe gül.', tone:true},
  {id:'b3',  name:'Beyaz Gül',              cat:'buket', price:150,  img:'assets/urunler/b3.jpg', desc:'Saflığı ve sadeliği yansıtan tek dal beyaz gül.', tone:true},
  {id:'b4',  name:'Turuncu Gül',            cat:'buket', price:150,  img:'assets/urunler/b4.jpg', desc:'Enerjik ve sıcak bir hediye için tek dal turuncu gül.', tone:true},
  {id:'b5',  name:"5'li Gül Seti",          cat:'buket', price:750,  img:'assets/urunler/b5.jpg', desc:'Seçtiğiniz renkte 5 adet birinci sınıf gülden oluşan şık set.', tone:true, colors:DEFAULT_COLORS},
  {id:'b6',  name:"7'li Gül Seti",          cat:'buket', price:1000, img:'assets/urunler/b6.jpg', desc:'Seçtiğiniz renkte 7 adet birinci sınıf gülden oluşan gösterişli set.', tone:true, colors:DEFAULT_COLORS},
  {id:'b7',  name:'Çardak Gül Renkli',      cat:'buket', price:200,  img:'assets/urunler/b7.jpg', desc:'Rustik görünümlü, renk seçenekli çardak gül demeti.', tone:true, colors:DEFAULT_COLORS},
  {id:'b8',  name:'Ayçiçeği',               cat:'buket', price:150,  img:'assets/urunler/b8.jpg', desc:'Neşeyi ve pozitif enerjiyi simgeleyen tek dal ayçiçeği.', tone:true},
  {id:'b9',  name:'Lale Dal',               cat:'buket', price:180,  img:'assets/urunler/b9.jpg', desc:'Baharın habercisi, zarif duruşlu tek dal lale.', tone:true},
  {id:'b10', name:'Kasımpatı (Krizantem) Dal', cat:'buket', price:200, img:'assets/urunler/b10.jpg', desc:'Uzun ömürlü, gösterişli krizantem dalı.', tone:true},
  {id:'b11', name:'Papatya (Renkli / Beyaz)', cat:'buket', price:200, img:'assets/urunler/b11.jpg', desc:'Sadeliği ve içtenliği simgeleyen papatya dalı.', tone:true},
  {id:'b12', name:'Mini Celbera',           cat:'buket', price:100,  img:'assets/urunler/b12.jpg', desc:'Küçük boy, canlı renkli mini gerbera dalı.', tone:true},
  {id:'b13', name:'Ortanca',                cat:'buket', price:750,  img:'assets/urunler/b13.jpg', desc:'Gösterişli, dolgun başlı ortanca (hydrangea) dalı.', tone:true},
  {id:'b14', name:'Lilyum',                 cat:'buket', price:400,  img:'assets/urunler/b14.jpg', desc:'Yoğun kokusu ve zarafetiyle öne çıkan lilyum dalı.', tone:true},
  {id:'b15', name:'Asya (Lilyum)',          cat:'buket', price:400,  img:'assets/urunler/b15.jpg', desc:'Canlı renkleriyle dikkat çeken Asya tipi lilyum.', tone:true},
  {id:'b16', name:'Şakayık',                cat:'buket', price:500,  img:'assets/urunler/b16.jpg', desc:'Katmerli yapısıyla gösterişli, romantik şakayık dalı.', tone:true},
  {id:'b17', name:'Anastasia Dal',          cat:'buket', price:400,  img:'assets/urunler/b17.jpg', desc:'İri başlı, uzun ömürlü Anastasia krizantem dalı.', tone:true},
  {id:'b18', name:'Celbera',                cat:'buket', price:80,   img:'assets/urunler/b18.jpg', desc:'Canlı renk seçenekleriyle klasik gerbera dalı.', tone:true},
  {id:'b19', name:'Okaliptüs',              cat:'buket', price:100,  img:'assets/urunler/b19.jpg', desc:'Buketlere ferah bir doku katan yeşillik dalı.', tone:true},
  {id:'b20', name:'Cipso',                  cat:'buket', price:100,  img:'assets/urunler/b20.jpg', desc:'İnce dokusuyla buketleri tamamlayan dolgu çiçeği.', tone:true},
  {id:'b21', name:'Gala',                   cat:'buket', price:200,  img:'assets/urunler/b21.jpg', desc:'Zarif duruşuyla buketlere şıklık katan Gala dalı.', tone:true},
  {id:'b22', name:'Misyantus Dal',          cat:'buket', price:150,  img:'assets/urunler/b22.jpg', desc:'Buketlere hareket katan dekoratif ot dalı.', tone:true},
  {id:'b23', name:'Hipericum',              cat:'buket', price:80,   img:'assets/urunler/b23.jpg', desc:'Renkli taneleriyle dikkat çeken dolgu dalı.', tone:true},
  {id:'b24', name:'Karanfil Dal',           cat:'buket', price:100,  img:'assets/urunler/b24.jpg', desc:'Uzun ömürlü, klasik ve zarif karanfil dalı.', tone:true},
  {id:'b25', name:'Hüsnüyusuf Dal',         cat:'buket', price:80,   img:'assets/urunler/b25.jpg', desc:'Hoş kokusuyla bilinen zarif çiçek dalı.', tone:true},
  {id:'b26', name:'Soliy Dal',              cat:'buket', price:80,   img:'assets/urunler/b26.jpg', desc:'Buketlere dolgunluk katan dekoratif dal.', tone:true},
  {id:'b27', name:'Aslanağızı Dal',         cat:'buket', price:150,  img:'assets/urunler/b27.jpg', desc:'Dikey duruşuyla buketlere hareket katan aslanağızı dalı.', tone:true},
  {id:'b28', name:'Katmerli Gül',           cat:'buket', price:200,  img:'assets/urunler/b28.jpg', desc:'Sık katmerli yapısıyla gösterişli özel gül çeşidi.', tone:true, colors:DEFAULT_COLORS},
  {id:'b29', name:'Yaka Çiçeği',            cat:'buket', price:200,  img:'assets/urunler/b29.jpg', desc:'Özel günler için özenle hazırlanan yaka çiçeği.', tone:true},

  /* ===== SAKSI & SALON BİTKİLERİ ===== */
  {id:'s1',  name:'Livistona',              cat:'salon', price:3500, img:'assets/urunler/s1.jpg', desc:'Geniş yapraklarıyla mekanlara tropik bir hava katan palmiye türü.'},
  {id:'s2',  name:'Beyaz Porselen Saksı Sukulent', cat:'salon', price:1200, img:'assets/urunler/s2.jpg', desc:'Şık beyaz porselen saksıda, az bakım gerektiren sukulent.'},
  {id:'s3',  name:'Fil Ayağı',              cat:'salon', price:2200, img:'assets/urunler/s3.jpg', desc:'Su depolayan gövdesiyle dayanıklı, iddialı bir salon bitkisi.'},
  {id:'s4',  name:'Kauçuk (70cm)',          cat:'salon', price:1200, img:'assets/urunler/s4.jpg', desc:'Parlak yapraklarıyla mekanlara şıklık katan 70cm kauçuk.'},
  {id:'s5',  name:'Kauçuk (130cm)',         cat:'salon', price:1600, img:'assets/urunler/s5.jpg', desc:'Gösterişli boyuyla dikkat çeken 130cm kauçuk bitkisi.'},
  {id:'s6',  name:'Starliçe (3 Kök 150cm)', cat:'salon', price:3000, img:'assets/urunler/s6.jpg', desc:'Gösterişli, iri yapraklı 3 köklü starliçe, 150cm.'},
  {id:'s7',  name:'Tropik (40cm)',          cat:'salon', price:1200, img:'assets/urunler/s7.jpg', desc:'Kompakt boyuyla her mekana uyum sağlayan tropik bitki.'},
  {id:'s8',  name:'Atatürk Çiçeği',         cat:'salon', price:400,  img:'assets/urunler/s8.jpg', desc:'Kurumsal ve özel alanlar için zarif bir salon bitkisi.'},
  {id:'s9',  name:'Yucca (3 Kök 160cm)',    cat:'salon', price:3500, img:'assets/urunler/s9.jpg', desc:'Gösterişli, 3 köklü ve 160cm boyunda yucca bitkisi.'},
  {id:'s10', name:'Mini Bonzai (Ginseng)',  cat:'salon', price:300,  img:'assets/urunler/s10.jpg', desc:'Masa üstleri için ideal, minyatür ginseng bonzai.'},
  {id:'s11', name:'Gri Küçük Boy Sukulent',  cat:'salon', price:500,  img:'assets/urunler/s11.jpg', desc:'Gri tonlarıyla dikkat çeken, az bakımlı küçük sukulent.'},
  {id:'s12', name:'Orkide Tek Dal',         cat:'salon', img:'assets/urunler/s12.jpg', desc:'Zarif tek dal orkide; aranjmanlı ya da aranjmansız seçenekli.', colors:DEFAULT_COLORS,
             variants:[{label:'Aranjmansız', price:1250},{label:'Aranjmanlı', price:1750}]},
  {id:'s13', name:'Orkide Çift Dal',        cat:'salon', img:'assets/urunler/s13.jpg', desc:'Gösterişli çift dal orkide; aranjmanlı ya da aranjmansız seçenekli.', colors:DEFAULT_COLORS,
             variants:[{label:'Aranjmansız', price:1750},{label:'Aranjmanlı', price:2250}]},
  {id:'s14', name:'Mavi Orkide Çift Dal',   cat:'salon', img:'assets/urunler/s14.jpg', desc:'Sıra dışı mavi tonlarıyla iddialı bir çift dal orkide.',
             variants:[{label:'Aranjmansız', price:2250},{label:'Aranjmanlı', price:2750}]},
  {id:'s15', name:'Marginata',              cat:'salon', price:1750, img:'assets/urunler/s15.jpg', desc:'İnce uzun yapraklarıyla modern mekanlara yakışan dracaena türü.'},
  {id:'s16', name:'Patos',                  cat:'salon', price:3500, img:'assets/urunler/s16.jpg', desc:'Sarkan yapraklarıyla göz alıcı, büyük boy pothos bitkisi.'},
  {id:'s17', name:'Bambu Dal',              cat:'salon', price:250,  img:'assets/urunler/s17.jpg', desc:'Bereket ve şans getirdiğine inanılan tekli bambu dalı.'},
  {id:'s18', name:'Bambu (3 Dal Cam Vazoda)', cat:'salon', price:1500, img:'assets/urunler/s18.jpg', desc:'Şık cam vazoda sunulan, 3 dal şanslı bambu.'},
  {id:'s19', name:'Antoryum (50cm)',        cat:'salon', price:1200, img:'assets/urunler/s19.jpg', desc:'Parlak kalp şeklindeki çiçekleriyle 50cm antoryum.'},
  {id:'s20', name:'Huzmanya',               cat:'salon', price:1000, img:'assets/urunler/s20.jpg', desc:'Canlı renkli çiçeğiyle dikkat çeken guzmania bromeliad.'},

  /* ===== YAPAY ÇİÇEKLER ===== */
  {id:'y1', name:'Mor Şakayık Buketi',      cat:'yapay', price:1500, img:'assets/urunler/y1.jpg', desc:'Yıllarca tazeliğini koruyan, ipeksi dokulu yapay mor şakayık buketi.', tone:true},
  {id:'y2', name:"Yapay Kırkbir Kırmızı Gül", cat:'yapay', price:3000, img:'assets/urunler/y2.jpg', desc:'41 adet solmayan kırmızı gülden oluşan gösterişli yapay buket.', tone:true},
  {id:'y3', name:'Yapay Özel Buketler',     cat:'yapay', img:'assets/urunler/y3.jpg', desc:'Farklı bütçelere uygun, solmayan özel tasarım yapay buketler.', tone:true,
            variants:[{label:'1.500 TL Seçeneği', price:1500},{label:'2.000 TL Seçeneği', price:2000},{label:'2.500 TL Seçeneği', price:2500},{label:'3.000 TL Seçeneği', price:3000}]},

  /* ===== ARANJMANLAR ===== */
  {id:'aj1', name:'Cam Vazo Aranjman',      cat:'aranjman', img:'assets/urunler/aj1.jpg', desc:'Şık cam vazoda, mevsim çiçekleriyle hazırlanan aranjman.', tone:true,
             variants:[{label:'1.000 TL Seçeneği', price:1000},{label:'1.500 TL Seçeneği', price:1500},{label:'2.000 TL Seçeneği', price:2000},{label:'2.500 TL Seçeneği', price:2500}]},
  {id:'aj2', name:'Seramik Aranjman',       cat:'aranjman', img:'assets/urunler/aj2.jpg', desc:'Zarif seramik kapta hazırlanan, uzun ömürlü çiçek aranjmanı.', tone:true,
             variants:[{label:'1.000 TL Seçeneği', price:1000},{label:'1.500 TL Seçeneği', price:1500},{label:'2.000 TL Seçeneği', price:2000},{label:'2.500 TL Seçeneği', price:2500}]},
  {id:'aj3', name:'Çanta Aranjman',         cat:'aranjman', img:'assets/urunler/aj3.jpg', desc:'Şık taşıma çantası içinde sunulan pratik ve estetik aranjman.', tone:true,
             variants:[{label:'1.000 TL Seçeneği', price:1000},{label:'1.500 TL Seçeneği', price:1500},{label:'2.000 TL Seçeneği', price:2000},{label:'2.500 TL Seçeneği', price:2500}]},

  /* ===== ÇELENK ===== */
  {id:'c1', name:'Tekli Çelenk',            cat:'celenk', price:3000, img:'assets/urunler/c1.jpg', desc:'Açılış ve özel günler için ayaklı, tekli gösterişli çelenk.'},
  {id:'c2', name:'Çiftli Çelenk',           cat:'celenk', price:5000, img:'assets/urunler/c1.jpg', desc:'Büyük ölçekli etkinlikler için görkemli çiftli çelenk.'},
  {id:'c3', name:'Cenaze Çelengi Tekli',    cat:'celenk', price:2500, img:'assets/urunler/c1.jpg', desc:'Anlamlı anlar için sade ve zarif tekli taziye çelengi.'},
  {id:'c4', name:'Cenaze Çelengi Çiftli',   cat:'celenk', price:4500, img:'assets/urunler/c1.jpg', desc:'Saygı ve anı ifade eden, gösterişli çiftli taziye çelengi.'},

  /* ===== ARAÇ SÜSLEME ===== */
  {id:'ac1', name:'Araç Fiyonk Seti',       cat:'arac', price:2500, img:'assets/urunler/ac1.jpg', desc:'Gelin arabaları için klasik fiyonk ve çiçek süsleme seti.'},
  {id:'ac2', name:'VIP Araç Süsleme Paketleri', cat:'arac', img:'assets/urunler/ac2.jpg', desc:'Farklı bütçelere uygun, gösterişli VIP araç süsleme paketleri.',
             variants:[{label:'3.000 TL Paket', price:3000},{label:'3.500 TL Paket', price:3500},{label:'4.000 TL Paket', price:4000},{label:'4.500 TL Paket', price:4500},{label:'5.000 TL Paket', price:5000}]},

  /* ===== OYUNCAK & HEDİYELİK ===== */
  {id:'o1', name:'Peluş Ayıcık 30cm',       cat:'oyuncak', price:250,  img:'assets/urunler/o1.jpg', desc:'Sevimli 30cm peluş ayıcık; kırmızı ya da beyaz seçenekli.', colors:['Kırmızı','Beyaz']},
  {id:'o2', name:'Oturan "Seni Seviyorum" Ayıcık (150cm)', cat:'oyuncak', price:2500, img:'assets/urunler/o2.jpg', desc:'Kalpli "Seni Seviyorum" yazılı, dev boy 150cm oturan ayıcık.'},
  {id:'o3', name:'Dev Peluş Ayı (170cm)',   cat:'oyuncak', price:3000, img:'assets/urunler/o3.jpg', desc:'Unutulmaz bir sürpriz için 170cm boyunda dev peluş ayı.'},

  /* ===== MUMLAR ===== */
  {id:'m1', name:'Küçük Boy Özel Mum',      cat:'mum', price:300, img:'assets/urunler/m1.jpg', desc:'El yapımı, hafif kokulu küçük boy özel tasarım mum.'},
  {id:'m2', name:'Orta Boy Özel Mum',       cat:'mum', price:400, img:'assets/urunler/m2.jpg', desc:'Hediyelik kutusunda sunulan, uzun yanma süreli orta boy mum.'},
  {id:'m3', name:'Büyük Boy Özel Mum',      cat:'mum', price:600, img:'assets/urunler/m3.jpg', desc:'İddialı bir hediye arayanlar için büyük boy özel tasarım mum.'},

  /* ===== CUPCAKE ===== */
  {id:'k1', name:"4'lü Aranjmanlı Cupcake Seti", cat:'cupcake', img:'assets/urunler/k1.jpg', desc:'Çiçek süslemeli, el yapımı 4 adet cupcake içeren özel set.',
            variants:[{label:'3.000 TL Seçeneği', price:3000},{label:'3.500 TL Seçeneği', price:3500}]}
];

/* ---------- Durum (State) ---------- */
let cart = [];
let filters = { cat:'all', search:'', maxPrice:5000 };

/* ---------- DOM Referansları ---------- */
const grid = document.getElementById('productGrid');
const resultsCount = document.getElementById('resultsCount');

const SAMEDAY_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>`;

/* ---------- Ürün Kartı Şablonu ---------- */
function matchesFilter(p){
  if(filters.cat!=='all' && p.cat!==filters.cat) return false;
  const minPrice = Array.isArray(p.variants) ? Math.min(...p.variants.map(v=>v.price)) : p.price;
  if(minPrice > filters.maxPrice) return false;
  if(filters.search){
    const q = filters.search.toLocaleLowerCase('tr-TR');
    const hay = (p.name+' '+p.desc+' '+(CAT_LABELS[p.cat]||'')).toLocaleLowerCase('tr-TR');
    if(!hay.includes(q)) return false;
  }
  return true;
}

function productCardHTML(p){
  const hasVariants = Array.isArray(p.variants);
  const priceHTML = hasVariants
    ? `<span class="p-price from">${fmt(Math.min.apply(null,p.variants.map(v=>v.price)))}</span>`
    : `<span class="p-price">${fmt(p.price)}</span>`;
  const variantHTML = hasVariants
    ? `<div class="p-opt"><select data-role="variant" aria-label="Seçenek seç">${p.variants.map((v,i)=>`<option value="${i}">${v.label} — ${fmt(v.price)}</option>`).join('')}</select></div>`
    : '';
  const colorHTML = p.colors
    ? `<div class="p-opt"><select data-role="color" aria-label="Renk seç">${p.colors.map(c=>`<option value="${c}">Renk: ${c}</option>`).join('')}</select></div>`
    : '';
  const toneHTML = p.tone
    ? `<div class="p-opt"><select data-role="tone" aria-label="Ambalaj tonu seç">${TONES.map(t=>`<option value="${t.id}">Ambalaj: ${t.name}</option>`).join('')}</select></div>`
    : '';
  return `
  <div class="p-card" data-id="${p.id}">
    <div class="p-media">
      <img src="${IMG(p.img)}" alt="${p.name}" loading="lazy">
      <button class="p-wish" type="button" aria-label="Favorilere ekle" data-role="wish"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-4.35-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.65 12 21 12 21Z"/></svg></button>
    </div>
    <div class="p-sameday">${SAMEDAY_ICON} Aynı Gün Teslimat</div>
    <div class="p-body">
      <span class="p-cat">${CAT_LABELS[p.cat]}</span>
      <h3 class="p-name">${p.name}</h3>
      <p class="p-desc">${p.desc}</p>
      ${variantHTML}${colorHTML}${toneHTML}
      <div class="p-price-row">
        <div>${priceHTML}</div>
        <button class="p-add" type="button" data-role="add" aria-label="Sepete ekle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg></button>
      </div>
    </div>
  </div>`;
}

function renderProducts(){
  const list = PRODUCTS.filter(matchesFilter);
  resultsCount.textContent = `${list.length} ürün listeleniyor`;
  if(list.length===0){
    grid.innerHTML = `<div class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg><p>Aramanızla eşleşen ürün bulunamadı.<br>Farklı bir kategori veya anahtar kelime deneyin.</p></div>`;
    return;
  }
  grid.innerHTML = list.map(productCardHTML).join('');
}

grid.addEventListener('click', function(e){
  const addBtn = e.target.closest('[data-role="add"]');
  if(addBtn){
    const card = addBtn.closest('.p-card');
    const id = card.dataset.id;
    const p = PRODUCTS.find(x=>x.id===id);
    let unitPrice = p.price;
    const metaParts = [];
    const variantSel = card.querySelector('[data-role="variant"]');
    if(variantSel){
      const v = p.variants[Number(variantSel.value)];
      unitPrice = v.price;
      metaParts.push(v.label);
    }
    const colorSel = card.querySelector('[data-role="color"]');
    if(colorSel){ metaParts.push('Renk: '+colorSel.value); }
    const toneSel = card.querySelector('[data-role="tone"]');
    if(toneSel){
      const t = TONES.find(t=>t.id===toneSel.value) || TONES[0];
      metaParts.push('Ambalaj: '+t.name);
    }
    if(!metaParts.length) metaParts.push(CAT_LABELS[p.cat]);
    addToCart({
      key: id + (variantSel?('-v'+variantSel.value):'') + (colorSel?('-c'+colorSel.value):'') + (toneSel?('-t'+toneSel.value):''),
      name: p.name,
      img: IMG(p.img),
      unitPrice,
      meta: metaParts.join(' · ')
    });
    addBtn.style.transform='scale(1.15) rotate(90deg)';
    setTimeout(()=>{ addBtn.style.transform=''; }, 220);
    return;
  }
  const wishBtn = e.target.closest('[data-role="wish"]');
  if(wishBtn){
    wishBtn.classList.toggle('active');
    const active = wishBtn.classList.contains('active');
    wishBtn.querySelector('svg').style.fill = active ? '#B5443C' : 'none';
    wishBtn.querySelector('svg').style.color = active ? '#B5443C' : 'currentColor';
  }
});

/* ---------- Sepet Mantığı ---------- */
const cartItemsWrap = document.getElementById('cartItems');
const cartFoot = document.getElementById('cartFoot');
const cartCountEl = document.getElementById('cartCount');
const cartSubtotalEl = document.getElementById('cartSubtotal');

function addToCart(item){
  const existing = cart.find(c=>c.key===item.key);
  if(existing){ existing.qty += 1; }
  else{ cart.push(Object.assign({qty:1}, item)); }
  renderCart();
  bumpCartCount();
  showToast(`${item.name} sepete eklendi`);
}

function cartItemHTML(c){
  return `
  <div class="cart-item" data-key="${c.key}">
    <img src="${c.img}" alt="${c.name}">
    <div class="ci-info">
      <h5>${c.name}</h5>
      <div class="ci-meta">${c.meta||''}</div>
      <div class="ci-row">
        <div class="ci-qty">
          <button type="button" data-role="dec" aria-label="Azalt">−</button>
          <span>${c.qty}</span>
          <button type="button" data-role="inc" aria-label="Arttır">+</button>
        </div>
        <div class="ci-price">${fmt(c.unitPrice*c.qty)}</div>
      </div>
    </div>
    <button class="ci-remove" type="button" data-role="remove" aria-label="Kaldır"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m2 0-1 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 6h12Z"/></svg></button>
  </div>`;
}

function renderCart(){
  const totalQty = cart.reduce((s,c)=>s+c.qty,0);
  cartCountEl.textContent = totalQty;
  cartCountEl.style.display = totalQty>0 ? 'flex':'none';

  if(cart.length===0){
    cartItemsWrap.innerHTML = `<div class="cart-empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 4h2l2.2 12.2a2 2 0 0 0 2 1.8h7.6a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="9.5" cy="20.5" r="1.4"/><circle cx="17.5" cy="20.5" r="1.4"/></svg>
      <p>Sepetiniz henüz boş.<br>Zarafeti keşfetmeye başlayın.</p>
      <a href="#urunler" class="btn btn-outline-gold btn-sm" id="cartEmptyBtn">Ürünlere Göz At</a>
    </div>`;
    cartFoot.style.display='none';
  } else {
    cartItemsWrap.innerHTML = cart.map(cartItemHTML).join('');
    cartFoot.style.display='block';
  }
  const subtotal = cart.reduce((s,c)=>s+c.unitPrice*c.qty,0);
  cartSubtotalEl.textContent = fmt(subtotal);
}

function bumpCartCount(){
  cartCountEl.classList.remove('bump');
  void cartCountEl.offsetWidth;
  cartCountEl.classList.add('bump');
}

cartItemsWrap.addEventListener('click', function(e){
  if(e.target.closest('#cartEmptyBtn')){ closeCart(); return; }
  const row = e.target.closest('.cart-item'); if(!row) return;
  const key = row.dataset.key;
  const item = cart.find(c=>c.key===key);
  if(!item) return;
  if(e.target.closest('[data-role="inc"]')){ item.qty++; renderCart(); }
  else if(e.target.closest('[data-role="dec"]')){ item.qty--; if(item.qty<=0){ cart = cart.filter(c=>c.key!==key); } renderCart(); }
  else if(e.target.closest('[data-role="remove"]')){ cart = cart.filter(c=>c.key!==key); renderCart(); }
});

/* ---------- Sepet Çekmecesi Aç/Kapat ---------- */
const cartDrawer = document.getElementById('cartDrawer');
const cartScrim = document.getElementById('cartScrim');
function openCart(){ cartDrawer.classList.add('open'); cartScrim.classList.add('show'); document.body.classList.add('no-scroll'); }
function closeCart(){ cartDrawer.classList.remove('open'); cartScrim.classList.remove('show'); document.body.classList.remove('no-scroll'); }
document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
cartScrim.addEventListener('click', closeCart);

/* ---------- Mobil Menü Aç/Kapat ---------- */
const mobileDrawer = document.getElementById('mobileDrawer');
const scrim = document.getElementById('scrim');
function openMobileMenu(){ mobileDrawer.classList.add('open'); scrim.classList.add('show'); document.body.classList.add('no-scroll'); }
function closeMobileMenu(){ mobileDrawer.classList.remove('open'); scrim.classList.remove('show'); document.body.classList.remove('no-scroll'); }
document.getElementById('menuToggle').addEventListener('click', openMobileMenu);
document.getElementById('drawerClose').addEventListener('click', closeMobileMenu);
scrim.addEventListener('click', closeMobileMenu);

/* ---------- Arama Paneli (header) ---------- */
const searchToggle = document.getElementById('searchToggle');
const searchPanel = document.getElementById('searchPanel');
searchToggle.addEventListener('click', function(){
  const showing = searchPanel.style.display==='block';
  searchPanel.style.display = showing ? 'none' : 'block';
  if(!showing) document.getElementById('quickSearch').focus();
});

/* ---------- Arama / Fiyat / Kategori Filtreleri ---------- */
const shopSearch = document.getElementById('shopSearch');
const quickSearch = document.getElementById('quickSearch');
function syncSearchInputs(val){
  if(shopSearch.value!==val) shopSearch.value = val;
  if(quickSearch.value!==val) quickSearch.value = val;
}
shopSearch.addEventListener('input', function(){ filters.search = this.value; syncSearchInputs(this.value); renderProducts(); });
quickSearch.addEventListener('input', function(){ filters.search = this.value; syncSearchInputs(this.value); renderProducts(); });

const priceRange = document.getElementById('priceRange');
const priceRangeVal = document.getElementById('priceRangeVal');
priceRange.addEventListener('input', function(){
  filters.maxPrice = Number(this.value);
  priceRangeVal.textContent = fmt(filters.maxPrice);
  renderProducts();
});

function setActiveCat(val){
  filters.cat = val;
  document.querySelectorAll('.cat-pill').forEach(b=>b.classList.toggle('active', b.dataset.cat===val));
  renderProducts();
}
document.querySelectorAll('.cat-pill').forEach(function(btn){
  btn.addEventListener('click', function(){ setActiveCat(btn.dataset.cat); });
});
document.querySelectorAll('a[data-cat]').forEach(function(link){
  link.addEventListener('click', function(){
    setActiveCat(link.dataset.cat);
    closeMobileMenu();
  });
});

/* ---------- Genel Modal Aç/Kapat ---------- */
function openModal(el){ el.classList.add('show'); document.body.classList.add('no-scroll'); }
function closeModal(el){ el.classList.remove('show'); document.body.classList.remove('no-scroll'); }

/* ---------- Çiçek Bakım Rehberi Modalı ---------- */
const careOverlay = document.getElementById('careOverlay');
document.getElementById('openCareGuide').addEventListener('click', function(){ openModal(careOverlay); });
document.getElementById('footerCareLink').addEventListener('click', function(e){ e.preventDefault(); openModal(careOverlay); });
document.getElementById('careClose').addEventListener('click', function(){ closeModal(careOverlay); });
careOverlay.addEventListener('click', function(e){ if(e.target===careOverlay) closeModal(careOverlay); });

/* =========================================================
   ÖZEL BUKET TASARLA (CUSTOMIZER)
   ========================================================= */
const FLOWERS = [
  {id:'gul',     name:'Gül',              per:150, emoji:'🌹'},
  {id:'karisik', name:'Karışık Mevsim',   per:150, emoji:'💐'}
];
const EXTRAS = [
  {id:'vazo',   name:'Cam Vazo (Kalıcı)',            desc:'Şık, kalıcı cam vazoda sunum', price:250},
  {id:'ayicik', name:'Mini Peluş Ayıcık (30cm)',      desc:'Sevimli, hediyelik 30cm peluş ayıcık', price:250}
];
const FLOWER_IMG = {
  gul: IMG('photo-1523693916903-027d144a2b7d'),
  karisik: IMG('photo-1623406795110-99f1c4325084')
};
const ASSEMBLY_FEE = 150;
let cz = { flower: FLOWERS[0], qty: 11, tone: TONES[0], extras: new Set() };

const czFlowersEl = document.getElementById('czFlowers');
const czTonesEl = document.getElementById('czTones');
const czExtrasEl = document.getElementById('czExtras');
const czQtyVal = document.getElementById('czQtyVal');
const czPreviewImg = document.getElementById('czPreviewImg');
const czPreviewName = document.getElementById('czPreviewName');

function renderCzFlowers(){
  czFlowersEl.innerHTML = FLOWERS.map(f=>`
    <button type="button" class="cz-flower-opt${f.id===cz.flower.id?' sel':''}" data-id="${f.id}">
      <span class="em">${f.emoji}</span><b>${f.name}</b><span>${f.per} TL/dal</span>
    </button>`).join('');
}
function renderCzTones(){
  czTonesEl.innerHTML = TONES.map(t=>`
    <button type="button" class="cz-tone-opt${t.id===cz.tone.id?' sel':''}" data-id="${t.id}">
      <span class="sw ${t.swatchClass}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="rgba(34,29,24,.55)"/><path d="M8 12.5l2.5 2.5L16 9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <b>${t.name}</b><span>Ücretsiz</span>
    </button>`).join('');
}
function renderCzExtras(){
  czExtrasEl.innerHTML = EXTRAS.map(x=>`
    <label class="cz-extra-opt${cz.extras.has(x.id)?' sel':''}" data-id="${x.id}">
      <span class="cb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg></span>
      <span class="tx"><b>${x.name}</b><span>${x.desc}</span></span>
      <span class="pr">+${x.price} TL</span>
    </label>`).join('');
}
function updateCzPreview(){
  czPreviewImg.src = FLOWER_IMG[cz.flower.id];
  czPreviewName.textContent = `${cz.flower.name} Bazlı Özel Buket`;
}
function updateCzPrice(){
  const flowerTotal = cz.flower.per * cz.qty;
  const extrasList = EXTRAS.filter(x=>cz.extras.has(x.id));
  const extrasTotal = extrasList.reduce((s,x)=>s+x.price,0);
  const total = ASSEMBLY_FEE + flowerTotal + extrasTotal;

  document.getElementById('czSumFlower').textContent = `${cz.flower.name} x${cz.qty}`;
  document.getElementById('czSumFlowerPrice').textContent = fmt(flowerTotal);
  document.getElementById('czSumTone').textContent = `Ambalaj: ${cz.tone.name}`;
  const extrasRow = document.getElementById('czSumExtrasRow');
  if(extrasList.length){
    extrasRow.style.display='flex';
    document.getElementById('czSumExtras').textContent = `Hediyeler (${extrasList.length})`;
    document.getElementById('czSumExtrasPrice').textContent = fmt(extrasTotal);
  } else {
    extrasRow.style.display='none';
  }
  document.getElementById('czTotal').textContent = fmt(total);
}

czFlowersEl.addEventListener('click', function(e){
  const opt = e.target.closest('.cz-flower-opt'); if(!opt) return;
  cz.flower = FLOWERS.find(f=>f.id===opt.dataset.id);
  renderCzFlowers(); updateCzPreview(); updateCzPrice();
});
czTonesEl.addEventListener('click', function(e){
  const opt = e.target.closest('.cz-tone-opt'); if(!opt) return;
  cz.tone = TONES.find(t=>t.id===opt.dataset.id);
  renderCzTones(); updateCzPrice();
});
czExtrasEl.addEventListener('click', function(e){
  const opt = e.target.closest('.cz-extra-opt'); if(!opt) return;
  const id = opt.dataset.id;
  if(cz.extras.has(id)) cz.extras.delete(id); else cz.extras.add(id);
  renderCzExtras(); updateCzPrice();
});
document.getElementById('czQtyMinus').addEventListener('click', function(){ cz.qty = Math.max(3, cz.qty-2); czQtyVal.textContent = cz.qty; updateCzPrice(); });
document.getElementById('czQtyPlus').addEventListener('click', function(){ cz.qty = Math.min(51, cz.qty+2); czQtyVal.textContent = cz.qty; updateCzPrice(); });

document.getElementById('czAddCart').addEventListener('click', function(){
  const flowerTotal = cz.flower.per*cz.qty;
  const extrasList = EXTRAS.filter(x=>cz.extras.has(x.id));
  const extrasTotal = extrasList.reduce((s,x)=>s+x.price,0);
  const total = ASSEMBLY_FEE + flowerTotal + extrasTotal;
  const metaParts = [`${cz.qty} dal`, 'Ambalaj: '+cz.tone.name];
  if(extrasList.length) metaParts.push(extrasList.map(x=>x.name).join(', '));
  addToCart({
    key: 'custom-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),
    name: `Özel Tasarım: ${cz.flower.name} Buketi`,
    img: FLOWER_IMG[cz.flower.id],
    unitPrice: total,
    meta: metaParts.join(' · ')
  });
  openCart();
});

/* =========================================================
   SEPETİ ONAYLA → MÜŞTERİ BİLGİ FORMU → WHATSAPP
   (Sakarya ilçe teslimat ücreti + Hızlı Teslimat + %20 WhatsApp İndirimi)
   ========================================================= */
const checkoutOverlay = document.getElementById('checkoutOverlay');
const anonRow = document.getElementById('anonRow');
const fastRow = document.getElementById('fastRow');
const deliveryDistrict = document.getElementById('deliveryDistrict');

document.getElementById('openCheckout').addEventListener('click', function(){
  if(cart.length===0) return;
  closeCart();
  updateCheckoutSummary();
  openModal(checkoutOverlay);
});
document.getElementById('checkoutClose').addEventListener('click', function(){ closeModal(checkoutOverlay); });
checkoutOverlay.addEventListener('click', function(e){ if(e.target===checkoutOverlay) closeModal(checkoutOverlay); });

anonRow.addEventListener('click', function(){ anonRow.classList.toggle('sel'); });
fastRow.addEventListener('click', function(){ fastRow.classList.toggle('sel'); updateCheckoutSummary(); });
deliveryDistrict.addEventListener('change', updateCheckoutSummary);

document.querySelectorAll('#deliveryDateToggle .toggle-opt').forEach(function(opt){
  opt.addEventListener('click', function(){
    document.querySelectorAll('#deliveryDateToggle .toggle-opt').forEach(o=>o.classList.remove('sel'));
    opt.classList.add('sel');
    document.getElementById('customDateWrap').style.display = opt.dataset.val==='custom' ? 'block' : 'none';
  });
});

function updateCheckoutSummary(){
  const subtotal = cart.reduce((s,c)=>s+c.unitPrice*c.qty,0);
  const discount = subtotal * 0.20;
  const afterDiscount = subtotal - discount;

  const distOpt = deliveryDistrict.options[deliveryDistrict.selectedIndex];
  const hasDistrict = distOpt && distOpt.value;
  const shippingFee = hasDistrict ? Number(distOpt.dataset.fee) : 0;
  const isFast = fastRow.classList.contains('sel');
  const fastFee = isFast ? 200 : 0;
  const grandTotal = afterDiscount + shippingFee + fastFee;

  const itemRows = cart.map(c=>`<div class="fs-row"><span>${c.name} x${c.qty}</span><span>${fmt(c.unitPrice*c.qty)}</span></div>`).join('');
  let html = itemRows;
  html += `<div class="fs-row"><span>Ürün Toplamı</span><span>${fmt(subtotal)}</span></div>`;
  html += `<div class="fs-row discount"><span>WhatsApp İndirimi (%20)</span><span>−${fmt(discount)}</span></div>`;
  html += `<div class="fs-row"><span>Teslimat${hasDistrict?(' — '+distOpt.value):''}</span><span>${hasDistrict?fmt(shippingFee):'İlçe seçin'}</span></div>`;
  if(isFast) html += `<div class="fs-row"><span>Hızlı Teslimat</span><span>+${fmt(fastFee)}</span></div>`;
  html += `<div class="fs-total"><span>Genel Toplam</span><b>${fmt(grandTotal)}</b></div>`;
  document.getElementById('checkoutSummary').innerHTML = html;
}

document.getElementById('checkoutForm').addEventListener('submit', function(e){
  e.preventDefault();
  if(cart.length===0) return;

  if(!deliveryDistrict.value){
    alert('Lütfen teslimat ilçenizi seçin.');
    deliveryDistrict.focus();
    return;
  }
  const districtName = deliveryDistrict.value;
  const shippingFee = Number(deliveryDistrict.options[deliveryDistrict.selectedIndex].dataset.fee);

  const dateOptEl = document.querySelector('#deliveryDateToggle .toggle-opt.sel');
  const dateOpt = dateOptEl ? dateOptEl.dataset.val : 'Bugün';
  let dateLabel = dateOpt;
  if(dateOpt==='custom'){
    const cd = document.getElementById('customDate').value;
    if(!cd){ alert('Lütfen teslimat tarihi seçin.'); return; }
    const d = new Date(cd+'T00:00:00');
    dateLabel = d.toLocaleDateString('tr-TR', {day:'2-digit', month:'long', year:'numeric'});
  }
  const timeSlot = document.getElementById('deliveryTime').value;
  const isFast = fastRow.classList.contains('sel');
  const fastFee = isFast ? 200 : 0;

  const senderName = document.getElementById('senderName').value.trim();
  const senderPhone = document.getElementById('senderPhone').value.trim();
  const receiverName = document.getElementById('receiverName').value.trim();
  const receiverPhone = document.getElementById('receiverPhone').value.trim();
  const receiverAddress = document.getElementById('receiverAddress').value.trim();
  const orderNote = document.getElementById('orderNote').value.trim();
  const isAnon = anonRow.classList.contains('sel');

  if(!senderName || !senderPhone || !receiverName || !receiverPhone || !receiverAddress){
    alert('Lütfen zorunlu (*) alanları eksiksiz doldurun.');
    return;
  }

  const subtotal = cart.reduce((s,c)=>s+c.unitPrice*c.qty,0);
  const discount = subtotal * 0.20;
  const afterDiscount = subtotal - discount;
  const grandTotal = afterDiscount + shippingFee + fastFee;

  let msg = '🌸 *DRITA FLOWERS – YENİ SİPARİŞ* 🌸\n\n';
  msg += '📦 *SİPARİŞ DETAYI:*\n';
  cart.forEach(function(c,i){
    msg += `${i+1}. ${c.name}${c.meta?(' ('+c.meta+')'):''} x${c.qty} — ${fmt(c.unitPrice*c.qty)}\n`;
  });
  msg += `\n💰 *Ürün Toplamı:* ${fmt(subtotal)}\n`;
  msg += `🎉 *WhatsApp İndirimi (%20):* -${fmt(discount)}\n`;
  msg += `🚚 *Teslimat (${districtName}):* ${fmt(shippingFee)}\n`;
  if(isFast) msg += `⚡ *Hızlı Teslimat:* +${fmt(fastFee)}\n`;
  msg += `💳 *GENEL TOPLAM:* ${fmt(grandTotal)}\n`;
  msg += '\n👤 *GÖNDEREN:*\n';
  msg += `Ad Soyad: ${senderName}\nTelefon: ${senderPhone}\n`;
  msg += '\n📍 *ALICI:*\n';
  msg += `Ad Soyad: ${receiverName}\nTelefon: ${receiverPhone}\nİlçe: ${districtName}\nAdres: ${receiverAddress}\n`;
  msg += `\n📅 *Teslimat:* ${dateLabel} — ${timeSlot}${isFast?' (Hızlı Teslimat)':''}\n`;
  if(orderNote) msg += `\n📝 *Sipariş / Kart Notu:* ${orderNote}\n`;
  msg += `\n🎁 *Gizli Gönderim (İsimsiz):* ${isAnon ? 'Evet — kart notunda gönderici adı belirtilmeyecek' : 'Hayır'}\n`;

  const url = 'https://wa.me/905070782597?text=' + encodeURIComponent(msg);
  window.open(url, '_blank');
});

/* ---------- Diğer: Header gölge, Reveal, Yıl, ESC ---------- */
const siteHeader = document.getElementById('siteHeader');
window.addEventListener('scroll', function(){ siteHeader.classList.toggle('scrolled', window.scrollY>10); });

const io = ('IntersectionObserver' in window) ? new IntersectionObserver(function(entries){
  entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
},{threshold:.15}) : null;
document.querySelectorAll('.reveal').forEach(function(el){ if(io) io.observe(el); else el.classList.add('in'); });

const yearEl = document.getElementById('yearNow');
if(yearEl) yearEl.textContent = new Date().getFullYear();

document.addEventListener('keydown', function(e){
  if(e.key==='Escape'){
    closeCart(); closeMobileMenu();
    closeModal(checkoutOverlay); closeModal(careOverlay);
    searchPanel.style.display='none';
  }
});

/* ---------- Toast ---------- */
let toastTimer;
function showToast(msg){
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 2600);
}

/* ---------- Başlangıç ---------- */
renderProducts();
renderCart();
renderCzFlowers();
renderCzTones();
renderCzExtras();
updateCzPreview();
updateCzPrice();

})();
