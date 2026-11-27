// Fallback Image Handler (Global)
const DEFAULT_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80";

function handleImageError(imgElement) {
  if (!imgElement.dataset.fallbackApplied) {
    imgElement.dataset.fallbackApplied = "true";
    imgElement.src = imgElement.dataset.fallback || DEFAULT_FALLBACK_IMAGE;
  }
}

// 10 Required Pharmacy Categories
const CATEGORIES = [
  {
    id: "Og‘riq qoldiruvchi dorilar",
    name: "Og‘riq qoldiruvchi dorilar",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Shamollash va grippga qarshi",
    name: "Shamollash va grippga qarshi",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Vitaminlar",
    name: "Vitaminlar",
    image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Yurak va qon tomir dorilari",
    name: "Yurak va qon tomir dorilari",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Bolalar uchun dorilar",
    name: "Bolalar uchun dorilar",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Antibiotiklar",
    name: "Antibiotiklar",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Allergiyaga qarshi",
    name: "Allergiyaga qarshi",
    image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Tibbiy buyumlar",
    name: "Tibbiy buyumlar",
    image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Gigiyena mahsulotlari",
    name: "Gigiyena mahsulotlari",
    image: "https://images.unsplash.com/photo-1584483766114-2cea6facdf57?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "Birinchi yordam vositalari",
    name: "Birinchi yordam vositalari",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=600&q=80"
  }
];

// 24 Demo Products across all 10 Categories
const PRODUCTS = [
  {
    id: 1,
    name: "Paratsetamol 500 mg (20 tabletka)",
    category: "Og‘riq qoldiruvchi dorilar",
    price: 8500,
    inStock: true,
    popular: 98,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "O‘zbekiston (Demo)",
    dosage: "500 mg tabletka",
    shortDesc: "Isitmani tushiruvchi va bosh, tish hamda mushak og‘riqlarini yengillashtiruvchi vosita.",
    fullDesc: "Paratsetamol yengil va o‘rtacha og‘riq sindromlari hamda shamollashdagi yuqori tana haroratini pasaytirish uchun qo‘llaniladi. Shifokor tavsiyasi bilan ichilsin.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Ibuprofen 400 mg (20 tabletka)",
    category: "Og‘riq qoldiruvchi dorilar",
    price: 16000,
    inStock: true,
    popular: 92,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "Yevropa (Demo)",
    dosage: "400 mg qobiqli tabletka",
    shortDesc: "Yallig‘lanishga qarshi, og‘riq qoldiruvchi va isitma tushiruvchi dori vositasi.",
    fullDesc: "Bosh og‘rig‘i, tish og‘rig‘i, bo‘g‘im va mushak og‘riqlarida qo‘llaniladigan yallig‘lanishga qarshi vosita. Ovqatdan keyin suv bilan ichiladi.",
    image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Nimesil 100 mg (10 paketcha)",
    category: "Og‘riq qoldiruvchi dorilar",
    price: 38000,
    inStock: true,
    popular: 89,
    requiresPrescription: true,
    isAntibiotic: false,
    manufacturer: "Italiya (Demo)",
    dosage: "100 mg granula",
    shortDesc: "O‘tkir og‘riqlarni bartaraf etuvchi suspenziya tayyorlash uchun granula.",
    fullDesc: "O‘tkir og‘riq sindromlarida qo‘llaniladi. Ushbu dori vositasi shifokor retsepti va nazorati ostida qabul qilinishi lozim.",
    image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Teraflu Limon (10 paketcha)",
    category: "Shamollash va grippga qarshi",
    price: 54000,
    inStock: true,
    popular: 96,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "Shveytsariya (Demo)",
    dosage: "Issiq ichimlik uchun kukun",
    shortDesc: "Gripp va O‘RVI alomatlari: isitma, burun bitishi va tana qaqshashiga qarshi.",
    fullDesc: "Issiq suvda eritib ichiladigan kompleks vosita. Shamollashning dastlabki belgilarini yengillashtirishga yordam beradi.",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "Ingavirin 90 mg (10 kapsula)",
    category: "Shamollash va grippga qarshi",
    price: 89000,
    inStock: true,
    popular: 87,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "Rossiya (Demo)",
    dosage: "90 mg kapsula",
    shortDesc: "Gripp va o‘tkir respirator virusli infeksiyalarga qarshi virusga qarshi vosita.",
    fullDesc: "Kasallikning birinchi alomatlari paydo bo‘lganda shifokor ko‘rsatmasiga binoan qabul qilinadi.",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "Otrivin 0.1% Burun spreyi (10 ml)",
    category: "Shamollash va grippga qarshi",
    price: 34000,
    inStock: true,
    popular: 85,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "Shveytsariya (Demo)",
    dosage: "0.1% dozalangan sprey",
    shortDesc: "Shamollash va tumovda burun nafasini tezda yengillashtiruvchi sprey.",
    fullDesc: "Burun shilliq qavati shishini kamaytiradi. 5 kundan ortiq uzluksiz qo‘llash tavsiya etilmaydi.",
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 7,
    name: "Vitamin D3 2000 IU (60 kapsula)",
    category: "Vitaminlar",
    price: 65000,
    inStock: true,
    popular: 97,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "AQSH (Demo)",
    dosage: "2000 Xalqaro birlik (IU)",
    shortDesc: "Immunitet, suyaklar va tishlar mustahkamligi uchun xolekalsiferol vitamini.",
    fullDesc: "Kundalik D3 vitamini yetishmovchiligini to‘ldirish va immun tizimini qo‘llab-quvvatlash uchun mo‘ljallangan biologik faol qo‘shimcha.",
    image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    name: "Vitamin C 1000 mg (20 eruvchan tabletka)",
    category: "Vitaminlar",
    price: 42000,
    inStock: true,
    popular: 91,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "Germaniya (Demo)",
    dosage: "1000 mg shivirlaydigan tabletka",
    shortDesc: "Apelsin ta’mli antioksidant va immunitetni mustahkamlovchi vitamin C.",
    fullDesc: "Bir stakan suvda eritib ichiladi. Organizmning infeksiyalarga chidamliligini oshirishga yordam beradi.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 9,
    name: "Omega-3 Baliq yog‘i 1000 mg (30 kapsula)",
    category: "Vitaminlar",
    price: 78000,
    inStock: true,
    popular: 88,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "Norvegiya (Demo)",
    dosage: "1000 mg yumshoq kapsula",
    shortDesc: "Yurak, miya faoliyati va ko‘rish qobiliyati uchun muhim yog‘ kislotalari.",
    fullDesc: "EPA va DHA kislotalariga boy sifatli baliq yog‘i kompleksi.",
    image: "https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 10,
    name: "Kardiomagnil 75 mg (30 tabletka)",
    category: "Yurak va qon tomir dorilari",
    price: 46000,
    inStock: true,
    popular: 93,
    requiresPrescription: true,
    isAntibiotic: false,
    manufacturer: "Daniya (Demo)",
    dosage: "75 mg + 15.2 mg tabletka",
    shortDesc: "Tromblar hosil bo‘lishining oldini olish va yurak-qon tomir himoyasi uchun.",
    fullDesc: "Yurak-qon tomir kasalliklarini profilaktika qilish maqsadida kardiolog shifokor tayinlovi bilan qabul qilinadi.",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 11,
    name: "Panangin Forte (60 tabletka)",
    category: "Yurak va qon tomir dorilari",
    price: 68000,
    inStock: true,
    popular: 84,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "Vengriya (Demo)",
    dosage: "Kaliy va magniy asparaginat",
    shortDesc: "Yurak mushaklarini kaliy va magniy minerallari bilan oziqlantiruvchi vosita.",
    fullDesc: "Organizmda kaliy va magniy tanqisligini bartaraf etish va yurak ritmini qo‘llab-quvvatlash uchun qo‘llaniladi.",
    image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 12,
    name: "Bolalar Nurofen Suspenziya (100 ml)",
    category: "Bolalar uchun dorilar",
    price: 39000,
    inStock: true,
    popular: 95,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "Buyuk Britaniya (Demo)",
    dosage: "100 mg / 5 ml qulupnay ta’mli",
    shortDesc: "3 oylikdan boshlab bolalarda isitma va og‘riqni tushiruvchi maxsus suspenziya.",
    fullDesc: "Qulay o‘lchov shpritsi bilan birga keladi. Doza bolaning vazniga qarab shifokor yoki yo‘riqnoma asosida belgilanadi.",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 13,
    name: "Akvadetrim D3 Bolalar tomchisi (10 ml)",
    category: "Bolalar uchun dorilar",
    price: 36000,
    inStock: true,
    popular: 90,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "Polsha (Demo)",
    dosage: "Suvda eruvchan D3 eritmasi",
    shortDesc: "Chaqaloqlar va bolalar suyak o‘sishi hamda raxit profilaktikasi uchun tomchi.",
    fullDesc: "Pediatr tavsiyasiga ko‘ra har kuni belgilangan tomchi miqdorida beriladi.",
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 14,
    name: "Amoksiklav 625 mg (15 tabletka)",
    category: "Antibiotiklar",
    price: 58000,
    inStock: true,
    popular: 86,
    requiresPrescription: true,
    isAntibiotic: true,
    manufacturer: "Sloveniya (Demo)",
    dosage: "500 mg + 125 mg tabletka",
    shortDesc: "Keng spektrli antibakterial vosita. Faqat shifokor retsepti bilan beriladi!",
    fullDesc: "DIQQAT! Ushbu dori antibiotik hisoblanadi. Onlayn savat orqali cheklovsiz sotilmaydi. Uni xarid qilish uchun shifokor retsepti bilan dorixonamizga murojaat qiling.",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 15,
    name: "Azitromitsin 500 mg (6 kapsula)",
    category: "Antibiotiklar",
    price: 29000,
    inStock: true,
    popular: 83,
    requiresPrescription: true,
    isAntibiotic: true,
    manufacturer: "O‘zbekiston (Demo)",
    dosage: "500 mg kapsula",
    shortDesc: "Makrolidlar guruhiga mansub antibiotik. Retseptsiz sotish qat’iyan taqiqlanadi.",
    fullDesc: "DIQQAT! Antibiotiklarni shifokor tayinlovisiz ichish sog‘liq uchun xavfli. Faqat shifokor retsepti asosida dorixonada beriladi.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 16,
    name: "Setirizin 10 mg (20 tabletka)",
    category: "Allergiyaga qarshi",
    price: 19500,
    inStock: true,
    popular: 91,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "Hindiston (Demo)",
    dosage: "10 mg tabletka",
    shortDesc: "Mavsumiy allergiya, aksirish, ko‘z yoshlanishi va teri qichishishiga qarshi.",
    fullDesc: "Antigistamin vosita bo‘lib, allergik rinit va eshakemi alomatlarini bartaraf etishda qo‘llaniladi.",
    image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 17,
    name: "Loratadin 10 mg (10 tabletka)",
    category: "Allergiyaga qarshi",
    price: 12000,
    inStock: false,
    popular: 79,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "O‘zbekiston (Demo)",
    dosage: "10 mg tabletka",
    shortDesc: "Uyquchanlik chaqirmaydigan allergiyaga qarshi samarali vosita.",
    fullDesc: "Allergik reaksiyalarni kamaytiradi. Hozirda demo omborda vaqtincha tugagan.",
    image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 18,
    name: "Avtomatik Qon Bosimi O‘lchagich (Tonometr)",
    category: "Tibbiy buyumlar",
    price: 345000,
    inStock: true,
    popular: 94,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "Yaponiya texnologiyasi (Demo)",
    dosage: "Yelkadagi manjetli elektron apparat",
    shortDesc: "Arterial qon bosimi va yurak urish tezligini aniq o‘lchovchi raqamli tonometr.",
    fullDesc: "Katta LCD displey, aritmiya indikatori va xotira funksiyasiga ega uy sharoitida foydalanish uchun qulay tibbiy jihoz.",
    image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 19,
    name: "Elektron Tibbiy Termometr",
    category: "Tibbiy buyumlar",
    price: 32000,
    inStock: true,
    popular: 88,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "Germaniya (Demo)",
    dosage: "Simobsiz raqamli termometr",
    shortDesc: "Tana haroratini 30 soniyada xavfsiz va aniq o‘lchovchi elektron termometr.",
    fullDesc: "Tarkibida simob yo‘q, bolalar va kattalar uchun xavfsiz, tovushli signalga ega.",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 20,
    name: "Pulsoksimetr (Barmoq datchigi)",
    category: "Tibbiy buyumlar",
    price: 115000,
    inStock: false,
    popular: 77,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "Xitoy (Demo)",
    dosage: "OLED ekranli datchik",
    shortDesc: "Qondagi kislorod darajasi (SpO2) va pulsni tezkor aniqlovchi qurilma.",
    fullDesc: "Bir tugma bosish orqali kislorod saturatsiyasi va yurak urishini ko‘rsatadi.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 21,
    name: "Antiseptik Gel (100 ml)",
    category: "Gigiyena mahsulotlari",
    price: 14000,
    inStock: true,
    popular: 90,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "O‘zbekiston (Demo)",
    dosage: "70% spirt + Aloe Vera ekstrakti",
    shortDesc: "Qo‘llarni bakteriya va viruslardan himoyalovchi namlantiruvchi antiseptik.",
    fullDesc: "Terini quritmaydi, yoqimli hidga ega, sumka va cho‘ntakda olib yurish uchun qulay.",
    image: "https://images.unsplash.com/photo-1584483766114-2cea6facdf57?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 22,
    name: "Tibbiy Niqoblar To‘plami (50 dona)",
    category: "Gigiyena mahsulotlari",
    price: 22000,
    inStock: true,
    popular: 85,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "O‘zbekiston (Demo)",
    dosage: "3 qatlamli himoya filtri",
    shortDesc: "Nafas olish oson bo‘lgan 3 qatlamli bir martalik himoya niqoblari.",
    fullDesc: "Yumshoq quloq bog‘ichlari va burun qisqichiga ega gigiyenik tibbiy niqoblar.",
    image: "https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 23,
    name: "Uy va Avtomobil Birinchi Yordam Qutichasi",
    category: "Birinchi yordam vositalari",
    price: 125000,
    inStock: true,
    popular: 93,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "O‘zbekiston (Demo)",
    dosage: "To‘liq jamlanma (22 turdagi vosita)",
    shortDesc: "Bint, leykoplastir, antiseptik, jgut va birinchi yordam vositalari to‘plami.",
    fullDesc: "Har bir xonadon, ofis va avtomobilda bo‘lishi zarur bo‘lgan birinchi tibbiy yordam to‘plami.",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 24,
    name: "Xlorgeksidin 0.05% Antiseptik Eritma (100 ml)",
    category: "Birinchi yordam vositalari",
    price: 7500,
    inStock: true,
    popular: 94,
    requiresPrescription: false,
    isAntibiotic: false,
    manufacturer: "O‘zbekiston (Demo)",
    dosage: "0.05% sirtqi eritma",
    shortDesc: "Kichik jarohatlar, tirnalishlar va terini zararsizlantirish uchun eritma.",
    fullDesc: "Teri va shilliq qavatlarni antiseptik tozalash uchun universal birinchi yordam vositasi.",
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=700&q=80"
  }
];

// Application State
let state = {
  cart: JSON.parse(localStorage.getItem("andijon_pharmacy_cart")) || [],
  favorites: JSON.parse(localStorage.getItem("andijon_pharmacy_favorites")) || [],
  selectedCategory: "all",
  searchQuery: "",
  sortBy: "popular",
  theme: localStorage.getItem("andijon_pharmacy_theme") || "light"
};

// Format Currency (UZS)
function formatPrice(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

// Save to LocalStorage
function saveCart() {
  localStorage.setItem("andijon_pharmacy_cart", JSON.stringify(state.cart));
  updateBadges();
}

function saveFavorites() {
  localStorage.setItem("andijon_pharmacy_favorites", JSON.stringify(state.favorites));
  updateBadges();
}

// Toast Notification
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  let iconClass = "fa-circle-check";
  if (type === "warning") iconClass = "fa-triangle-exclamation";
  if (type === "danger") iconClass = "fa-circle-xmark";

  toast.innerHTML = `<i class="fa-solid ${iconClass}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Update Header & Mobile Badges
function updateBadges() {
  const totalCartItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalFavItems = state.favorites.length;

  document.getElementById("cartBadge").textContent = totalCartItems;
  document.getElementById("mobCartBadge").textContent = totalCartItems;
  document.getElementById("favoritesBadge").textContent = totalFavItems;
  document.getElementById("mobFavBadge").textContent = totalFavItems;
}

// Render Categories
function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  const select = document.getElementById("categoryFilterSelect");

  grid.innerHTML = "";
  select.innerHTML = `<option value="all">Barcha kategoriyalar (${PRODUCTS.length})</option>`;

  CATEGORIES.forEach((cat) => {
    const count = PRODUCTS.filter((p) => p.category === cat.id).length;

    // Select option
    const option = document.createElement("option");
    option.value = cat.id;
    option.textContent = `${cat.name} (${count})`;
    select.appendChild(option);

    // Category Card
    const card = document.createElement("div");
    card.className = `category-card ${state.selectedCategory === cat.id ? "active" : ""}`;
    card.innerHTML = `
      <div class="category-img-wrap">
        <img src="${cat.image}" alt="${cat.name}" loading="lazy" onerror="handleImageError(this)" />
      </div>
      <div class="category-body">
        <h3>${cat.name}</h3>
        <span class="category-count">${count}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      state.selectedCategory = state.selectedCategory === cat.id ? "all" : cat.id;
      document.getElementById("categoryFilterSelect").value = state.selectedCategory;
      renderCategories();
      renderProducts();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });

    grid.appendChild(card);
  });
}

// Filter & Sort Products
function getFilteredProducts() {
  let list = [...PRODUCTS];

  // Filter by category
  if (state.selectedCategory !== "all") {
    list = list.filter((p) => p.category === state.selectedCategory);
  }

  // Filter by search query
  if (state.searchQuery.trim() !== "") {
    const q = state.searchQuery.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  // Sort
  if (state.sortBy === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === "name-asc") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    list.sort((a, b) => b.popular - a.popular);
  }

  return list;
}

// Render Products Grid
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const emptyState = document.getElementById("emptyCatalogState");
  const resultsText = document.getElementById("resultsCountText");
  const clearFiltersBtn = document.getElementById("clearAllFiltersBtn");

  const filtered = getFilteredProducts();
  resultsText.textContent = `Jami ${filtered.length} ta mahsulot topildi`;

  if (state.selectedCategory !== "all" || state.searchQuery.trim() !== "") {
    clearFiltersBtn.classList.remove("hidden");
  } else {
    clearFiltersBtn.classList.add("hidden");
  }

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = "";

  filtered.forEach((product) => {
    const isFav = state.favorites.includes(product.id);
    const card = document.createElement("article");
    card.className = "product-card";

    // Action button logic (Antibiotics cannot be freely added to cart)
    let actionButtonHtml = "";
    if (product.isAntibiotic) {
      actionButtonHtml = `
        <button type="button" class="btn btn-rx-restricted" onclick="openProductModal(${product.id})">
          <i class="fa-solid fa-file-prescription"></i> Retsept talab etiladi
        </button>
      `;
    } else if (!product.inStock) {
      actionButtonHtml = `
        <button type="button" class="btn btn-add-cart" disabled>
          <i class="fa-solid fa-ban"></i> Mavjud emas
        </button>
      `;
    } else {
      actionButtonHtml = `
        <button type="button" class="btn btn-primary btn-add-cart" onclick="addToCart(${product.id})">
          <i class="fa-solid fa-cart-plus"></i> Savatga
        </button>
      `;
    }

    card.innerHTML = `
      <div class="product-img-box">
        <div class="product-badges">
          ${
            product.inStock
              ? `<span class="p-badge badge-stock-in"><i class="fa-solid fa-check"></i> Mavjud (Demo)</span>`
              : `<span class="p-badge badge-stock-out"><i class="fa-solid fa-xmark"></i> Mavjud emas</span>`
          }
          ${
            product.requiresPrescription
              ? `<span class="p-badge badge-rx"><i class="fa-solid fa-notes-medical"></i> Retsept bilan</span>`
              : ""
          }
        </div>

        <button type="button" class="fav-toggle-btn ${isFav ? "active" : ""}" onclick="toggleFavorite(${product.id})" title="Sevimlilarga qo‘shish">
          <i class="${isFav ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>

        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="handleImageError(this)" />
      </div>

      <div class="product-body">
        <span class="product-cat-label">${product.category}</span>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.shortDesc}</p>

        <div class="product-price-row">
          <span class="product-price">${formatPrice(product.price)}</span>
          <span class="demo-price-tag">Demo narx</span>
        </div>

        <div class="product-actions">
          ${actionButtonHtml}
          <button type="button" class="btn-details" onclick="openProductModal(${product.id})" title="Batafsil ma’lumot">
            <i class="fa-regular fa-eye"></i>
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

// Add to Cart with safety checks
function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  if (product.isAntibiotic) {
    showToast("Antibiotiklar onlayn savat orqali sotilmaydi. Retsept talab etiladi!", "warning");
    openProductModal(productId);
    return;
  }

  if (!product.inStock) {
    showToast("Ushbu mahsulot hozirda mavjud emas.", "danger");
    return;
  }

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }

  saveCart();
  renderCart();

  if (product.requiresPrescription) {
    showToast(`"${product.name}" savatga qo‘shildi. Eslatma: Retsept talab etiladi!`, "warning");
  } else {
    showToast(`"${product.name}" savatga qo‘shildi!`);
  }
}

// Change Cart Quantity
function updateCartQty(productId, delta) {
  const itemIndex = state.cart.findIndex((i) => i.id === productId);
  if (itemIndex === -1) return;

  state.cart[itemIndex].qty += delta;
  if (state.cart[itemIndex].qty <= 0) {
    state.cart.splice(itemIndex, 1);
    showToast("Mahsulot savatdan o‘chirildi", "danger");
  }

  saveCart();
  renderCart();
}

// Remove Item from Cart
function removeFromCart(productId) {
  state.cart = state.cart.filter((i) => i.id !== productId);
  saveCart();
  renderCart();
  showToast("Mahsulot savatdan o‘chirildi", "danger");
}

// Render Cart Drawer
function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const footer = document.getElementById("cartFooter");
  const totalCountEl = document.getElementById("cartTotalCount");
  const totalPriceEl = document.getElementById("cartTotalPrice");

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="margin-top: 24px;">
        <div class="empty-icon"><i class="fa-solid fa-bag-shopping"></i></div>
        <h3>Savatingiz bo‘sh</h3>
        <p>Kerakli dori vositalarini katalogdan tanlab savatga qo‘shing.</p>
      </div>
    `;
    footer.classList.add("hidden");
    return;
  }

  footer.classList.remove("hidden");
  container.innerHTML = "";

  let totalQty = 0;
  let totalSum = 0;

  state.cart.forEach((cartItem) => {
    const product = PRODUCTS.find((p) => p.id === cartItem.id);
    if (!product) return;

    totalQty += cartItem.qty;
    totalSum += product.price * cartItem.qty;

    const itemEl = document.createElement("div");
    itemEl.className = "cart-item";
    itemEl.innerHTML = `
      <img src="${product.image}" alt="${product.name}" onerror="handleImageError(this)" />
      <div class="cart-item-info">
        <div class="cart-item-title">${product.name}</div>
        <div class="cart-item-price">${formatPrice(product.price * cartItem.qty)}</div>
        <div class="cart-qty-controls">
          <div class="qty-box">
            <button type="button" class="qty-btn" onclick="updateCartQty(${product.id}, -1)">-</button>
            <span class="qty-val">${cartItem.qty}</span>
            <button type="button" class="qty-btn" onclick="updateCartQty(${product.id}, 1)">+</button>
          </div>
          <button type="button" class="remove-item-btn" onclick="removeFromCart(${product.id})" title="O‘chirish">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
    container.appendChild(itemEl);
  });

  totalCountEl.textContent = `${totalQty} dona`;
  totalPriceEl.textContent = formatPrice(totalSum);
}

// Toggle Favorite
function toggleFavorite(productId) {
  const index = state.favorites.indexOf(productId);
  if (index === -1) {
    state.favorites.push(productId);
    showToast("Sevimlilar ro‘yxatiga qo‘shildi");
  } else {
    state.favorites.splice(index, 1);
    showToast("Sevimlilardan olib tashlandi", "warning");
  }

  saveFavorites();
  renderProducts();
  renderFavorites();
}

// Render Favorites Drawer
function renderFavorites() {
  const container = document.getElementById("favoritesItemsContainer");

  if (state.favorites.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="margin-top: 24px;">
        <div class="empty-icon"><i class="fa-regular fa-heart"></i></div>
        <h3>Sevimlilar bo‘sh</h3>
        <p>Yoqtirgan dorilaringizni yurakcha belgisini bosib saqlab qo‘ying.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = "";
  state.favorites.forEach((favId) => {
    const product = PRODUCTS.find((p) => p.id === favId);
    if (!product) return;

    const item = document.createElement("div");
    item.className = "cart-item";
    item.innerHTML = `
      <img src="${product.image}" alt="${product.name}" onerror="handleImageError(this)" />
      <div class="cart-item-info">
        <div class="cart-item-title">${product.name}</div>
        <div class="cart-item-price">${formatPrice(product.price)}</div>
        <div class="cart-qty-controls">
          ${
            product.isAntibiotic
              ? `<button type="button" class="btn btn-rx-restricted" style="padding: 6px 10px; font-size: 0.78rem;" onclick="openProductModal(${product.id})">Retseptli dori</button>`
              : product.inStock
              ? `<button type="button" class="btn btn-primary" style="padding: 6px 12px; font-size: 0.78rem;" onclick="addToCart(${product.id})">Savatga qo‘shish</button>`
              : `<span style="font-size: 0.78rem; color: var(--danger);">Mavjud emas</span>`
          }
          <button type="button" class="remove-item-btn" onclick="toggleFavorite(${product.id})" title="O‘chirish">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
    container.appendChild(item);
  });
}

// Product Detail Modal
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const backdrop = document.getElementById("productModalBackdrop");
  const content = document.getElementById("productModalContent");

  let rxWarningHtml = "";
  if (product.isAntibiotic) {
    rxWarningHtml = `
      <div class="modal-rx-box">
        <strong><i class="fa-solid fa-ban"></i> Antibiotik — Onlayn sotilmaydi!</strong><br/>
        Ushbu dori vositasi kuchli antibakterial ta’sirga ega bo‘lganligi sababli savat orqali cheklovsiz sotilmaydi. Uni faqat shifokor retsepti bilan <strong>ANDIJON PHARMACY</strong> dorixonasida xarid qilishingiz mumkin.
      </div>
    `;
  } else if (product.requiresPrescription) {
    rxWarningHtml = `
      <div class="modal-rx-box">
        <strong><i class="fa-solid fa-file-prescription"></i> Retsept talab etiladi!</strong><br/>
        Ushbu dorini qabul qilishdan oldin albatta shifokor bilan maslahatlashing va yetkazib berishda retseptni taqdim eting.
      </div>
    `;
  } else {
    rxWarningHtml = `
      <div class="modal-rx-box" style="background: var(--primary-soft); border-color: rgba(22,163,74,0.25);">
        <strong><i class="fa-solid fa-user-doctor"></i> Shifokor yoki farmatsevt tavsiyasi:</strong><br/>
        Har qanday dori vositasini yo‘riqnomaga amal qilgan holda va mutaxassis maslahati bilan qo‘llang.
      </div>
    `;
  }

  let modalBtnHtml = "";
  if (product.isAntibiotic) {
    modalBtnHtml = `
      <a href="#contact" onclick="closeAllModals()" class="btn btn-outline btn-block">
        <i class="fa-solid fa-location-dot"></i> Dorixona manzilini ko‘rish
      </a>
    `;
  } else if (!product.inStock) {
    modalBtnHtml = `
      <button type="button" class="btn btn-add-cart btn-block" disabled>Hozirda mavjud emas</button>
    `;
  } else {
    modalBtnHtml = `
      <button type="button" class="btn btn-primary btn-block" onclick="addToCart(${product.id}); closeAllModals();">
        <i class="fa-solid fa-cart-plus"></i> Savatga qo‘shish — ${formatPrice(product.price)}
      </button>
    `;
  }

  content.innerHTML = `
    <div class="product-modal-grid">
      <div>
        <img src="${product.image}" alt="${product.name}" class="product-modal-img" onerror="handleImageError(this)" />
      </div>
      <div>
        <span class="section-tag">${product.category}</span>
        <h3 id="modalProductTitle" style="font-size: 1.35rem; margin-bottom: 8px;">${product.name}</h3>
        <div style="font-size: 1.3rem; font-weight: 800; color: var(--primary); margin-bottom: 10px;">
          ${formatPrice(product.price)} <span style="font-size: 0.78rem; font-weight: 500; color: var(--text-muted);">(Demo narx)</span>
        </div>
        <p style="font-size: 0.9rem; color: var(--text-muted);">${product.fullDesc}</p>

        ${rxWarningHtml}

        <ul class="modal-meta-list">
          <li><span>Chiqarilish shakli:</span> <strong>${product.dosage}</strong></li>
          <li><span>Ishlab chiqaruvchi:</span> <strong>${product.manufacturer}</strong></li>
          <li><span>Holati:</span> <strong>${product.inStock ? "Mavjud (Demo)" : "Mavjud emas"}</strong></li>
        </ul>

        ${modalBtnHtml}
      </div>
    </div>
  `;

  backdrop.classList.add("open");
}

// Drawer & Modal Controls
function openDrawer(drawerId, overlayId) {
  document.getElementById(drawerId).classList.add("open");
  document.getElementById(overlayId).classList.add("open");
}

function closeDrawers() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
  document.getElementById("favoritesDrawer").classList.remove("open");
  document.getElementById("favoritesOverlay").classList.remove("open");
}

function closeAllModals() {
  document.getElementById("productModalBackdrop").classList.remove("open");
  document.getElementById("checkoutModalBackdrop").classList.remove("open");
  document.getElementById("successModalBackdrop").classList.remove("open");
}

// Theme Toggle (Dark Mode)
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const icon = document.getElementById("themeIcon");
  if (theme === "dark") {
    icon.className = "fa-solid fa-sun";
  } else {
    icon.className = "fa-solid fa-moon";
  }
  localStorage.setItem("andijon_pharmacy_theme", theme);
}

// Initialize Events
document.addEventListener("DOMContentLoaded", () => {
  // Hide Loader
  setTimeout(() => {
    const loader = document.getElementById("pageLoader");
    if (loader) loader.classList.add("fade-out");
  }, 450);

  // Apply Saved Theme
  applyTheme(state.theme);

  // Initial Render
  renderCategories();
  renderProducts();
  renderCart();
  renderFavorites();
  updateBadges();

  // Theme Toggle Button
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    applyTheme(state.theme);
  });

  // Search Inputs Sync (Header & Catalog)
  const headerSearch = document.getElementById("headerSearchInput");
  const catalogSearch = document.getElementById("catalogSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  function handleSearchChange(value) {
    state.searchQuery = value;
    headerSearch.value = value;
    catalogSearch.value = value;

    if (value.trim() !== "") {
      clearSearchBtn.classList.remove("hidden");
    } else {
      clearSearchBtn.classList.add("hidden");
    }
    renderProducts();
  }

  headerSearch.addEventListener("input", (e) => {
    handleSearchChange(e.target.value);
  });

  headerSearch.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    }
  });

  catalogSearch.addEventListener("input", (e) => {
    handleSearchChange(e.target.value);
  });

  clearSearchBtn.addEventListener("click", () => {
    handleSearchChange("");
  });

  // Category Select Filter
  document.getElementById("categoryFilterSelect").addEventListener("change", (e) => {
    state.selectedCategory = e.target.value;
    renderCategories();
    renderProducts();
  });

  // Sort Select
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // Reset Filters
  function resetAllFilters() {
    state.selectedCategory = "all";
    state.searchQuery = "";
    state.sortBy = "popular";
    headerSearch.value = "";
    catalogSearch.value = "";
    clearSearchBtn.classList.add("hidden");
    document.getElementById("categoryFilterSelect").value = "all";
    document.getElementById("sortSelect").value = "popular";
    renderCategories();
    renderProducts();
  }

  document.getElementById("resetCategoryBtn").addEventListener("click", resetAllFilters);
  document.getElementById("clearAllFiltersBtn").addEventListener("click", resetAllFilters);
  document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);

  // Footer Category Links
  document.querySelectorAll("[data-footer-cat]").forEach((link) => {
    link.addEventListener("click", () => {
      const cat = link.getAttribute("data-footer-cat");
      state.selectedCategory = cat;
      document.getElementById("categoryFilterSelect").value = cat;
      renderCategories();
      renderProducts();
    });
  });

  // Cart & Favorites Drawers
  document.getElementById("openCartBtn").addEventListener("click", () => {
    openDrawer("cartDrawer", "cartOverlay");
  });
  document.getElementById("mobCartBtn").addEventListener("click", () => {
    openDrawer("cartDrawer", "cartOverlay");
  });
  document.getElementById("closeCartBtn").addEventListener("click", closeDrawers);
  document.getElementById("cartOverlay").addEventListener("click", closeDrawers);

  document.getElementById("openFavoritesBtn").addEventListener("click", () => {
    openDrawer("favoritesDrawer", "favoritesOverlay");
  });
  document.getElementById("mobFavoritesBtn").addEventListener("click", () => {
    openDrawer("favoritesDrawer", "favoritesOverlay");
  });
  document.getElementById("closeFavoritesBtn").addEventListener("click", closeDrawers);
  document.getElementById("favoritesOverlay").addEventListener("click", closeDrawers);

  // Mobile Menu Toggle
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("mobile-open");
  });

  // Open Checkout Modal
  document.getElementById("proceedCheckoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) return;
    closeDrawers();

    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const totalSum = state.cart.reduce((sum, item) => {
      const prod = PRODUCTS.find((p) => p.id === item.id);
      return sum + (prod ? prod.price * item.qty : 0);
    }, 0);

    document.getElementById("checkoutItemCount").textContent = `${totalQty} dona`;
    document.getElementById("checkoutTotalAmount").textContent = formatPrice(totalSum);
    document.getElementById("checkoutModalBackdrop").classList.add("open");
  });

  // Submit Checkout Form (Demo Mode)
  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const note = document.getElementById("orderNote").value.trim();
    const payment = document.querySelector('input[name="paymentMethod"]:checked').value;

    const totalSum = state.cart.reduce((sum, item) => {
      const prod = PRODUCTS.find((p) => p.id === item.id);
      return sum + (prod ? prod.price * item.qty : 0);
    }, 0);

    const demoOrderNumber = "AP-" + Math.floor(100000 + Math.random() * 900000);

    document.getElementById("successOrderSummary").textContent =
      `Hurmatli ${name}, buyurtmangiz demo rejimda muvaffaqiyatli qabul qilindi! (Haqiqiy serverga yuborilmadi)`;

    document.getElementById("successDetailsBox").innerHTML = `
      <div><strong>Buyurtma raqami:</strong> #${demoOrderNumber}</div>
      <div><strong>Mijoz:</strong> ${name}</div>
      <div><strong>Telefon:</strong> ${phone}</div>
      <div><strong>Manzil:</strong> ${address}</div>
      <div><strong>To‘lov usuli:</strong> ${payment}</div>
      ${note ? `<div><strong>Izoh:</strong> ${note}</div>` : ""}
      <div><strong>Jami summa:</strong> <span style="color: var(--primary); font-weight: 700;">${formatPrice(totalSum)}</span></div>
    `;

    // Clear Cart
    state.cart = [];
    saveCart();
    renderCart();
    e.target.reset();

    closeAllModals();
    document.getElementById("successModalBackdrop").classList.add("open");
  });

  // Close Modals
  document.getElementById("closeProductModalBtn").addEventListener("click", closeAllModals);
  document.getElementById("closeCheckoutModalBtn").addEventListener("click", closeAllModals);
  document.getElementById("closeSuccessModalBtn").addEventListener("click", closeAllModals);

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  // Back to Top Button
  const backToTopBtn = document.getElementById("backToTopBtn");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.remove("hidden");
    } else {
      backToTopBtn.classList.add("hidden");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
