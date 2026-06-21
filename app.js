// Mock Accommodation Data
const HOTELS = [
  {
    id: 1,
    name: "더 오션 레지던스 제주",
    location: "제주도 서귀포시",
    rating: 4.9,
    stars: 5,
    reviewsCount: 342,
    image: "assets/images/hotel_jeju_ocean.png",
    price: 250000,
    tags: ["오션뷰", "인피니티 풀", "조식 제공"],
    description: "제주의 아름다운 푸른 바다를 품은 럭셔리 리조트입니다. 모든 객실에서 완벽한 오션뷰를 감상할 수 있으며, 사계절 온수 풀을 운영합니다.",
    features: [
      { name: "무료 와이파이", icon: "fa-wifi" },
      { name: "인피니티 온수풀", icon: "fa-water" },
      { name: "미쉐린 조식뷔페", icon: "fa-utensils" },
      { name: "피트니스 센터", icon: "fa-dumbbell" },
      { name: "무료 발레파킹", icon: "fa-car" },
      { name: "객실 내 스파", icon: "fa-spa" }
    ],
    rooms: [
      { id: "jeju-deluxe", name: "디럭스 오션 더블", price: 250000, capacity: 2, desc: "킹 사이즈 침대 1개, 전면 통창 바다 전망, 최고급 어메니티 포함" },
      { id: "jeju-suite", name: "프레지덴셜 스위트", price: 480000, capacity: 4, desc: "침실 2개, 프라이빗 온수풀 테라스 보유, 라운지 프리패스 혜택" }
    ],
    reviews: [
      { author: "김지민", rating: 5, content: "통창 너머로 보이는 바다가 환상적이었어요. 직원분들도 너무 친절하고 침대도 너무 편했습니다.", date: "2026-06-15" },
      { author: "이민우", rating: 5, content: "인피니티 풀 물 온도가 딱 좋았고 객실 위생 상태도 완벽합니다. 재방문 의사 100%입니다.", date: "2026-06-10" },
      { author: "박태양", rating: 4, content: "조식 메뉴가 다양하고 맛있었어요. 방에서 들리는 파도 소리가 최고였습니다.", date: "2026-06-03" }
    ]
  },
  {
    id: 2,
    name: "시그니엘 센트럴 서울",
    location: "서울특별시 중구",
    rating: 4.8,
    stars: 5,
    reviewsCount: 512,
    image: "assets/images/hotel_seoul_tower.png",
    price: 320000,
    tags: ["시티뷰", "다이닝 뷔페", "럭셔리 스파"],
    description: "서울 중심부에서 도심의 야경을 감상하며 프라이빗한 휴식을 즐길 수 있는 프리미엄 호텔입니다. 미쉐린 스타 다이닝과 럭셔리 스파 서비스를 제공합니다.",
    features: [
      { name: "무료 와이파이", icon: "fa-wifi" },
      { name: "스파 & 사우나", icon: "fa-spa" },
      { name: "실내 온수풀", icon: "fa-water" },
      { name: "미쉐린 파인다이닝", icon: "fa-utensils" },
      { name: "비즈니스 라운지", icon: "fa-laptop-code" },
      { name: "컨시어지 서비스", icon: "fa-bell" }
    ],
    rooms: [
      { id: "seoul-deluxe", name: "그랜드 디럭스 킹", price: 320000, capacity: 2, desc: "남산타워 및 서울 시티 뷰, 이탈리아 대리석 욕실, 웰컴 티 서비스" },
      { id: "seoul-suite", name: "로열 스위트 룸", price: 650000, capacity: 3, desc: "전용 멤버십 클럽 라운지 무료 이용, 최고급 프리미엄 더블 침대 2개" }
    ],
    reviews: [
      { author: "박서연", rating: 5, content: "야경이 정말 아름답네요. 룸서비스 퀄리티가 대단했고 스파도 훌륭했습니다.", date: "2026-06-19" },
      { author: "최유진", rating: 4, content: "가격대는 꽤 있는 편이지만 그 가치를 충분히 증명합니다. 특별한 날에 가기 최적화된 곳.", date: "2026-06-18" },
      { author: "정현우", rating: 5, content: "친절함의 끝판왕이네요. 직원분들의 세심한 배려 덕분에 즐거운 휴가 보냈습니다.", date: "2026-06-11" }
    ]
  },
  {
    id: 3,
    name: "해운대 한옥 스테이 경재",
    location: "부산광역시 해운대구",
    rating: 4.7,
    stars: 4,
    reviewsCount: 189,
    image: "assets/images/hotel_busan_hanok.png",
    price: 180000,
    tags: ["한옥 감성", "독채형 숙소", "야외 자쿠지"],
    description: "전통 한옥의 고즈넉한 매력과 현대적인 편의성이 조화롭게 어우러진 독채형 감성 숙소입니다. 프라이빗 자쿠지에서 지친 몸을 힐링해 보세요.",
    features: [
      { name: "무료 와이파이", icon: "fa-wifi" },
      { name: "독채형 프라이빗", icon: "fa-house" },
      { name: "개별 노천탕", icon: "fa-bath" },
      { name: "전통 다도 세트", icon: "fa-mug-hot" },
      { name: "친환경 어메니티", icon: "fa-leaf" },
      { name: "전통 한정식 조식", icon: "fa-bowl-rice" }
    ],
    rooms: [
      { id: "busan-hanok", name: "해운 한옥 독채", price: 180000, capacity: 2, desc: "전통 온돌 마루, 프라이빗 마당 및 노천 온수탕 보유, 다도 세트 제공" },
      { id: "busan-suite", name: "경재 별당 스위트", price: 280000, capacity: 4, desc: "복층 구조의 대형 한옥, 개별 마당 및 대형 자쿠지, 전통 다식 포함" }
    ],
    reviews: [
      { author: "정다은", rating: 5, content: "도심 속에서 한옥의 정취를 느낄 수 있어 참 좋았습니다. 노천탕 물 온도도 따끈하니 힐링되었어요.", date: "2026-06-12" },
      { author: "홍길동", rating: 4, content: "부모님 모시고 갔는데 정말 대만족하셨어요. 차 마시는 다도 공간이 최고였습니다.", date: "2026-06-08" },
      { author: "이성준", rating: 5, content: "깔끔하고 고풍스러우면서도 현대적인 설비가 잘 구비되어 불편함이 전혀 없었습니다.", date: "2026-06-02" }
    ]
  },
  {
    id: 4,
    name: "포레스트 캐빈 강원",
    location: "강원도 평창군",
    rating: 4.6,
    stars: 4,
    reviewsCount: 220,
    image: "assets/images/hotel_gangwon_forest.png",
    price: 150000,
    tags: ["포레스트뷰", "바베큐 가능", "반려동물 동반"],
    description: "빽빽한 전나무 숲속에서 아침 새소리를 들으며 깨어날 수 있는 오두막 스타일의 자연 숙소입니다. 밤에는 밤하늘의 쏟아지는 별을 감상해 보세요.",
    features: [
      { name: "무료 와이파이", icon: "fa-wifi" },
      { name: "개별 테라스 데크", icon: "fa-compass" },
      { name: "캠핑 불멍 세트", icon: "fa-fire" },
      { name: "개별 바베큐", icon: "fa-drumstick-bite" },
      { name: "반려동물 웰컴팩", icon: "fa-paw" },
      { name: "숲 산책로", icon: "fa-tree" }
    ],
    rooms: [
      { id: "gangwon-cabin", name: "포레스트 캐빈", price: 150000, capacity: 2, desc: "나무 향 가득한 아늑한 다락방 침실, 전용 테라스 및 불멍 화로대 제공" },
      { id: "gangwon-family", name: "패밀리 캐빈 하우스", price: 230000, capacity: 5, desc: "넓은 거실, 개별 바베큐장, 반려동물 동반 가능 객실, 벽난로 세팅" }
    ],
    reviews: [
      { author: "윤민재", rating: 5, content: "바쁜 도시 생활에서 벗어나 완벽히 피톤치드로 힐링하고 갑니다. 불멍 감성이 예술입니다.", date: "2026-06-14" },
      { author: "한아름", rating: 4, content: "숙소 앞 숲길이 너무 예뻤어요. 댕댕이랑 같이 숲 산책하고 고기 구워먹기 딱 좋았습니다.", date: "2026-06-11" },
      { author: "김철수", rating: 5, content: "통창으로 숲을 보는 것만으로 피로가 다 풀리네요. 조용하고 깨끗합니다.", date: "2026-05-30" }
    ]
  }
];

// App State Management
let currentFilter = {
  destination: "",
  checkin: "",
  checkout: "",
  guests: { adults: 2, children: 0, rooms: 1 },
  stars: [4, 5], // Default select 4 and 5 stars
  maxPrice: 500000
};

let selectedHotel = null;
let selectedRoom = null;

// DOM Load Event
document.addEventListener("DOMContentLoaded", () => {
  initDatePickers();
  initGuestSetup();
  initAutocomplete();
  initFilterControls();
  initTabNavigation();
  initModalControls();
  
  // Render Initial Hotel List and Load Bookings
  renderHotels(HOTELS);
  renderBookings();
});

// 1. Tab Navigation Configuration
function initTabNavigation() {
  const tabs = document.querySelectorAll(".nav-tab");
  const logo = document.getElementById("logo-btn");
  
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const targetView = tab.getAttribute("data-target");
      switchView(targetView);
    });
  });

  logo.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("tab-search").click();
  });
}

function switchView(viewId) {
  document.querySelectorAll(".view-panel").forEach(panel => {
    panel.style.display = "none";
  });
  document.getElementById(viewId).style.display = "block";
  
  if (viewId === "bookings-view") {
    renderBookings();
  }
}

// 2. Date Pickers Configuration
function initDatePickers() {
  const checkinInput = document.getElementById("checkin");
  const checkoutInput = document.getElementById("checkout");
  
  // Set defaults: Checkin = today, Checkout = tomorrow
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  
  const formatDateString = (date) => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };
  
  const todayStr = formatDateString(today);
  const tomorrowStr = formatDateString(tomorrow);
  
  checkinInput.value = todayStr;
  checkinInput.min = todayStr;
  checkoutInput.value = tomorrowStr;
  checkoutInput.min = tomorrowStr;
  
  currentFilter.checkin = todayStr;
  currentFilter.checkout = tomorrowStr;
  
  // Handlers for date changes
  checkinInput.addEventListener("change", (e) => {
    const newCheckinVal = e.target.value;
    currentFilter.checkin = newCheckinVal;
    
    // Set minimum checkout date to next day of checkin
    const checkinDate = new Date(newCheckinVal);
    const minCheckoutDate = new Date(checkinDate);
    minCheckoutDate.setDate(checkinDate.getDate() + 1);
    
    const minCheckoutStr = formatDateString(minCheckoutDate);
    checkoutInput.min = minCheckoutStr;
    
    // If checkout is before or equal to new checkin, force adjust checkout
    if (new Date(checkoutInput.value) <= checkinDate) {
      checkoutInput.value = minCheckoutStr;
      currentFilter.checkout = minCheckoutStr;
    }
  });
  
  checkoutInput.addEventListener("change", (e) => {
    currentFilter.checkout = e.target.value;
  });
}

// 3. Autocomplete / Suggestions Configuration
function initAutocomplete() {
  const destInput = document.getElementById("destination");
  const suggestionsBox = document.getElementById("dest-suggestions");
  const items = suggestionsBox.querySelectorAll(".suggestion-item");
  
  destInput.addEventListener("focus", () => {
    suggestionsBox.style.display = "block";
  });
  
  destInput.addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase().trim();
    currentFilter.destination = val;
    let visibleCount = 0;
    
    items.forEach(item => {
      const txt = item.querySelector("span").textContent.toLowerCase();
      if (txt.includes(val)) {
        item.style.display = "flex";
        visibleCount++;
      } else {
        item.style.display = "none";
      }
    });
    
    suggestionsBox.style.display = visibleCount > 0 ? "block" : "none";
  });
  
  items.forEach(item => {
    item.addEventListener("click", () => {
      const val = item.getAttribute("data-value");
      destInput.value = val;
      currentFilter.destination = val;
      suggestionsBox.style.display = "none";
    });
  });
  
  // Close suggestions box on clicking outside
  document.addEventListener("click", (e) => {
    if (!destInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
      suggestionsBox.style.display = "none";
    }
  });
}

// 4. Guest & Room Setup Configuration
function initGuestSetup() {
  const guestInput = document.getElementById("guest-setup");
  const dropdown = document.getElementById("guest-dropdown");
  
  // Show / hide guest setup dropdown
  guestInput.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.style.display = dropdown.style.display === "flex" ? "none" : "flex";
  });
  
  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target) && !guestInput.contains(e.target)) {
      dropdown.style.display = "none";
    }
  });
  
  // Counters Configuration
  setupCounter("adult", 1, 10, 2);
  setupCounter("child", 0, 8, 0);
  setupCounter("room", 1, 5, 1);
  
  updateGuestInputDisplay();
}

function setupCounter(type, min, max, initialVal) {
  const valSpan = document.getElementById(`${type}-val`);
  const decBtn = document.getElementById(`${type}-dec`);
  const incBtn = document.getElementById(`${type}-inc`);
  
  let val = initialVal;
  valSpan.textContent = val;
  currentFilter.guests[type + "s"] = val;
  
  decBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (val > min) {
      val--;
      valSpan.textContent = val;
      currentFilter.guests[type + "s"] = val;
      updateGuestInputDisplay();
      toggleButtons();
    }
  });
  
  incBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (val < max) {
      val++;
      valSpan.textContent = val;
      currentFilter.guests[type + "s"] = val;
      updateGuestInputDisplay();
      toggleButtons();
    }
  });
  
  function toggleButtons() {
    decBtn.disabled = val <= min;
    incBtn.disabled = val >= max;
  }
  
  toggleButtons();
}

function updateGuestInputDisplay() {
  const guests = currentFilter.guests;
  const displayVal = `성인 ${guests.adults}명, 아동 ${guests.children}명, 객실 ${guests.rooms}개`;
  document.getElementById("guest-setup").value = displayVal;
}

// 5. Filter & Slider Control Configuration
function initFilterControls() {
  // Star Buttons
  const starBtns = document.querySelectorAll(".star-btn");
  currentFilter.stars = [5]; // Only 5성 active by default in markup
  
  starBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const starVal = parseInt(btn.getAttribute("data-stars"));
      if (btn.classList.contains("active")) {
        // Prevent deselecting all stars
        if (currentFilter.stars.length > 1) {
          btn.classList.remove("active");
          currentFilter.stars = currentFilter.stars.filter(s => s !== starVal);
        } else {
          showToast("최소 1개 이상의 성급을 선택해야 합니다.", "error");
        }
      } else {
        btn.classList.add("active");
        currentFilter.stars.push(starVal);
      }
    });
  });
  
  // Price Slider
  const priceSlider = document.getElementById("price-range");
  const priceValue = document.getElementById("price-value");
  
  priceSlider.addEventListener("input", (e) => {
    const val = parseInt(e.target.value);
    currentFilter.maxPrice = val;
    priceValue.textContent = val.toLocaleString() + "원";
  });
  
  // Search submit trigger
  const btnSubmit = document.getElementById("btn-search-submit");
  btnSubmit.addEventListener("click", () => {
    performSearch();
  });
}

function performSearch() {
  const filtered = HOTELS.filter(hotel => {
    // 1. Destination Match
    if (currentFilter.destination) {
      const q = currentFilter.destination.toLowerCase();
      const matchLoc = hotel.location.toLowerCase().includes(q);
      const matchName = hotel.name.toLowerCase().includes(q);
      if (!matchLoc && !matchName) return false;
    }
    
    // 2. Stars Match
    if (!currentFilter.stars.includes(hotel.stars)) {
      return false;
    }
    
    // 3. Price Match
    if (hotel.price > currentFilter.maxPrice) {
      return false;
    }
    
    return true;
  });
  
  renderHotels(filtered);
  
  const countText = filtered.length > 0 
    ? `조건에 맞는 숙소가 ${filtered.length}건 검색되었습니다.`
    : "조건에 부합하는 숙소가 존재하지 않습니다.";
  document.getElementById("search-result-count").textContent = countText;
  
  showToast(`검색이 완료되었습니다 (${filtered.length}건)`, "success");
}

// 6. Hotel Card Rendering
function renderHotels(hotelsList) {
  const container = document.getElementById("hotel-grid-container");
  container.innerHTML = "";
  
  if (hotelsList.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-state-icon"><i class="fa-solid fa-hotel"></i></div>
        <h3>검색 결과가 없습니다</h3>
        <p>상세 필터나 가격 제한을 올려 다시 검색해 보세요.</p>
        <button class="btn-empty-action" onclick="resetFilters()">필터 초기화</button>
      </div>
    `;
    return;
  }
  
  hotelsList.forEach(hotel => {
    const card = document.createElement("div");
    card.className = "hotel-card";
    card.addEventListener("click", () => openDetailModal(hotel));
    
    // Build tags string
    const tagsHTML = hotel.tags.map(tag => `<span class="tag-badge">${tag}</span>`).join("");
    
    card.innerHTML = `
      <div class="hotel-img-wrapper">
        <img class="hotel-img" src="${hotel.image}" alt="${hotel.name}">
        <span class="rating-badge">
          <i class="fa-solid fa-star"></i> ${hotel.rating}
        </span>
        <span class="star-rating-indicator">
          ${"★".repeat(hotel.stars)} ${hotel.stars}성급
        </span>
      </div>
      <div class="hotel-info-body">
        <div class="hotel-location">
          <i class="fa-solid fa-location-dot"></i> ${hotel.location}
        </div>
        <h3 class="hotel-name">${hotel.name}</h3>
        <div class="hotel-tags">
          ${tagsHTML}
        </div>
        <div class="hotel-card-footer">
          <div class="price-box">
            <span class="price-label">1박 요금 (세금 포함)</span>
            <span class="price-amount">${hotel.price.toLocaleString()}<span>원~</span></span>
          </div>
          <button class="btn-detail">상세 보기</button>
        </div>
      </div>
    `;
    
    container.appendChild(card);
  });
}

function resetFilters() {
  currentFilter.destination = "";
  currentFilter.stars = [3, 4, 5];
  currentFilter.maxPrice = 800000;
  
  // UI Reset
  document.getElementById("destination").value = "";
  
  const starBtns = document.querySelectorAll(".star-btn");
  starBtns.forEach(btn => btn.classList.add("active"));
  
  const priceSlider = document.getElementById("price-range");
  priceSlider.value = 800000;
  document.getElementById("price-value").textContent = "800,000원";
  
  performSearch();
}

// 7. Modals Controllers & Logic
function initModalControls() {
  const detailModal = document.getElementById("detail-modal");
  const bookingModal = document.getElementById("booking-modal");
  
  const closeDetail = document.getElementById("btn-close-detail");
  const closeBooking = document.getElementById("btn-close-booking");
  
  closeDetail.addEventListener("click", () => {
    detailModal.style.display = "none";
    document.body.style.overflow = "auto";
  });
  
  closeBooking.addEventListener("click", () => {
    bookingModal.style.display = "none";
  });
  
  // Close modals on clicking overlay background
  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) {
      detailModal.style.display = "none";
      document.body.style.overflow = "auto";
    }
  });
  
  bookingModal.addEventListener("click", (e) => {
    if (e.target === bookingModal) {
      bookingModal.style.display = "none";
    }
  });
}

// 7a. Open Hotel Detail Modal
function openDetailModal(hotel) {
  selectedHotel = hotel;
  const modal = document.getElementById("detail-modal");
  const modalBody = document.getElementById("detail-modal-body");
  
  // Calculate review score distribution (mock bars mapping)
  const fiveStarsCount = Math.round(hotel.reviewsCount * 0.7);
  const fourStarsCount = Math.round(hotel.reviewsCount * 0.2);
  const threeStarsCount = Math.round(hotel.reviewsCount * 0.1);
  
  const getPct = (cnt) => (cnt / hotel.reviewsCount * 100).toFixed(0);
  
  // Render details layout
  let featuresHTML = hotel.features.map(f => `
    <div class="feature-item">
      <i class="fa-solid ${f.icon}"></i>
      <span>${f.name}</span>
    </div>
  `).join("");
  
  let roomsHTML = hotel.rooms.map(room => `
    <div class="room-card">
      <h4 class="room-name">${room.name}</h4>
      <p class="room-desc">${room.desc}</p>
      <div class="room-details-row">
        <div class="room-capacity">
          <i class="fa-solid fa-user-group"></i> 최대 투숙 인원: ${room.capacity}명
        </div>
        <div class="room-price-box">
          <div class="room-price">${room.price.toLocaleString()}<span>원 / 1박</span></div>
        </div>
      </div>
      <button class="btn-book-room" onclick="openBookingModal(${hotel.id}, '${room.id}')">
        이 객실 선택하기 <i class="fa-solid fa-arrow-right"></i>
      </button>
    </div>
  `).join("");

  let reviewsHTML = hotel.reviews.map(rev => {
    const initial = rev.author.substring(0, 1);
    return `
      <div class="review-item">
        <div class="review-header">
          <div class="review-author-info">
            <div class="author-avatar">${initial}</div>
            <div>
              <div class="author-name">${rev.author}</div>
              <div class="review-stars">${"★".repeat(rev.rating)}${"☆".repeat(5-rev.rating)}</div>
            </div>
          </div>
          <div class="review-date">${rev.date}</div>
        </div>
        <div class="review-content">${rev.content}</div>
      </div>
    `;
  }).join("");

  modalBody.innerHTML = `
    <!-- Top Gallery -->
    <div class="detail-gallery">
      <img class="detail-main-img" src="${hotel.image}" alt="${hotel.name}">
      <div class="gallery-overlay">
        <div class="detail-stars">${"★".repeat(hotel.stars)} ${hotel.stars}성급 호텔</div>
        <h2 class="detail-title">${hotel.name}</h2>
        <div class="detail-location-text">
          <i class="fa-solid fa-location-dot"></i> ${hotel.location}
        </div>
      </div>
    </div>
    
    <!-- Info Content Grid -->
    <div class="detail-content-layout">
      <!-- Left pane: overview features and reviews -->
      <div class="detail-left-pane">
        <!-- Overview -->
        <div>
          <h3 class="detail-section-title"><i class="fa-solid fa-circle-info"></i> 숙소 소개</h3>
          <p class="detail-description">${hotel.description}</p>
        </div>
        
        <!-- Amenities -->
        <div>
          <h3 class="detail-section-title"><i class="fa-solid fa-wand-magic-sparkles"></i> 주요 편의 시설</h3>
          <div class="detail-features">
            ${featuresHTML}
          </div>
        </div>
        
        <!-- Reviews Section -->
        <div>
          <h3 class="detail-section-title"><i class="fa-solid fa-comments"></i> 실시간 이용 후기 (${hotel.reviewsCount}개)</h3>
          <div class="reviews-summary">
            <div class="rating-huge">
              ${hotel.rating}
              <span>평점 만점 5.0</span>
            </div>
            <div class="rating-progress-bars">
              <div class="progress-row">
                <span>5점</span>
                <div class="progress-bar-bg"><div class="progress-bar-fill" style="width: ${getPct(fiveStarsCount)}%;"></div></div>
                <span>${getPct(fiveStarsCount)}%</span>
              </div>
              <div class="progress-row">
                <span>4점</span>
                <div class="progress-bar-bg"><div class="progress-bar-fill" style="width: ${getPct(fourStarsCount)}%;"></div></div>
                <span>${getPct(fourStarsCount)}%</span>
              </div>
              <div class="progress-row">
                <span>3점</span>
                <div class="progress-bar-bg"><div class="progress-bar-fill" style="width: ${getPct(threeStarsCount)}%;"></div></div>
                <span>${getPct(threeStarsCount)}%</span>
              </div>
            </div>
          </div>
          
          <div class="reviews-list">
            ${reviewsHTML}
          </div>
        </div>
      </div>
      
      <!-- Right pane: Rooms list selections (Sticky context) -->
      <div class="detail-right-pane">
        <h3 class="detail-section-title"><i class="fa-solid fa-bed"></i> 예약 객실 선택</h3>
        <div class="rooms-container">
          ${roomsHTML}
        </div>
      </div>
    </div>
  `;
  
  modal.style.display = "flex";
  document.body.style.overflow = "hidden"; // Prevent background scrolling
}

// 7b. Open Booking Modal Form
function openBookingModal(hotelId, roomId) {
  const hotel = HOTELS.find(h => h.id === hotelId);
  const room = hotel.rooms.find(r => r.id === roomId);
  
  selectedHotel = hotel;
  selectedRoom = room;
  
  const modal = document.getElementById("booking-modal");
  const modalBody = document.getElementById("booking-modal-body");
  
  // Calculate nights
  const checkinDate = new Date(currentFilter.checkin);
  const checkoutDate = new Date(currentFilter.checkout);
  const diffTime = Math.abs(checkoutDate - checkinDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
  
  // Calculations
  const totalPrice = room.price * diffDays;
  const taxPrice = Math.round(totalPrice * 0.1);
  const finalPrice = totalPrice + taxPrice;
  
  modalBody.innerHTML = `
    <div class="booking-header">
      <h3>예약 및 결제하기</h3>
      <p>숙소와 객실을 확인하고 예약자 정보를 입력해주세요.</p>
    </div>
    
    <!-- Billing Summary -->
    <div class="booking-summary-card">
      <div class="summary-row">
        <strong>숙소명</strong>
        <span>${hotel.name}</span>
      </div>
      <div class="summary-row">
        <strong>객실 정보</strong>
        <span>${room.name}</span>
      </div>
      <div class="summary-row">
        <strong>숙박 일정</strong>
        <span>${currentFilter.checkin} ~ ${currentFilter.checkout} (${diffDays}박)</span>
      </div>
      <div class="summary-row">
        <strong>숙박 인원</strong>
        <span>성인 ${currentFilter.guests.adults}명, 아동 ${currentFilter.guests.children}명</span>
      </div>
      <div class="summary-row">
        <strong>1박당 요금</strong>
        <span>${room.price.toLocaleString()}원</span>
      </div>
      <div class="summary-row">
        <strong>총 객실 금액</strong>
        <span>${totalPrice.toLocaleString()}원</span>
      </div>
      <div class="summary-row">
        <strong>부가가치세 (10%)</strong>
        <span>${taxPrice.toLocaleString()}원</span>
      </div>
      <div class="summary-row total">
        <strong>최종 결제 금액</strong>
        <span class="total-price">${finalPrice.toLocaleString()}원</span>
      </div>
    </div>
    
    <!-- User Input Form -->
    <form class="booking-form" id="booking-submit-form" onsubmit="handlePayAndConfirm(event, ${finalPrice})">
      <div class="form-group">
        <label for="booker-name">예약자명 *</label>
        <input type="text" id="booker-name" required placeholder="실명을 입력하세요">
      </div>
      <div class="form-row-grid">
        <div class="form-group">
          <label for="booker-phone">휴대폰 번호 *</label>
          <input type="tel" id="booker-phone" required placeholder="010-XXXX-XXXX" pattern="[0-9]{2,3}-[0-9]{3,4}-[0-9]{4}">
        </div>
        <div class="form-group">
          <label for="booker-email">이메일 주소 *</label>
          <input type="email" id="booker-email" required placeholder="example@email.com">
        </div>
      </div>
      <div class="form-group">
        <label for="special-request">특별 요청사항 (선택)</label>
        <textarea id="special-request" rows="3" placeholder="예: 금연 객실 원합니다, 체크인이 늦어질 예정입니다 등"></textarea>
      </div>
      
      <button type="submit" class="btn-pay-submit">결제 및 예약 완료하기</button>
    </form>
  `;
  
  modal.style.display = "flex";
}

// 7c. Complete Booking Submit & Trigger Confirmation JS Alert
function handlePayAndConfirm(event, finalPrice) {
  event.preventDefault();
  
  const name = document.getElementById("booker-name").value.trim();
  const phone = document.getElementById("booker-phone").value.trim();
  const email = document.getElementById("booker-email").value.trim();
  const specialRequest = document.getElementById("special-request").value.trim();
  
  // Format checkin / checkout
  const checkinDate = new Date(currentFilter.checkin);
  const checkoutDate = new Date(currentFilter.checkout);
  const diffDays = Math.ceil(Math.abs(checkoutDate - checkinDate) / (1000 * 60 * 60 * 24)) || 1;
  
  // Create booking code: SF + YYYYMMDD + random 4 digits
  const today = new Date();
  const dateStr = today.getFullYear() + String(today.getMonth()+1).padStart(2,'0') + String(today.getDate()).padStart(2,'0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  const bookingCode = `SF-${dateStr}-${rand}`;
  
  // Booking Object
  const newBooking = {
    code: bookingCode,
    hotelId: selectedHotel.id,
    hotelName: selectedHotel.name,
    hotelImg: selectedHotel.image,
    roomName: selectedRoom.name,
    checkin: currentFilter.checkin,
    checkout: currentFilter.checkout,
    nights: diffDays,
    guests: `성인 ${currentFilter.guests.adults}명, 아동 ${currentFilter.guests.children}명`,
    bookerName: name,
    bookerPhone: phone,
    bookerEmail: email,
    specialRequest: specialRequest,
    totalPaid: finalPrice,
    createdAt: today.toISOString()
  };
  
  // Save to LocalStorage
  let bookings = JSON.parse(localStorage.getItem("stayfit_bookings")) || [];
  bookings.unshift(newBooking); // Put new booking at the top
  localStorage.setItem("stayfit_bookings", JSON.stringify(bookings));
  
  // Format confirmation text for alert
  const confirmationMessage = `
===================================
     예약 확정서 (StayFit)
===================================
■ 예약 번호: ${bookingCode}
■ 숙소명: ${selectedHotel.name}
■ 객실 타입: ${selectedRoom.name}
■ 일정: ${currentFilter.checkin} ~ ${currentFilter.checkout} (${diffDays}박)
■ 인원: 성인 ${currentFilter.guests.adults}명, 아동 ${currentFilter.guests.children}명
■ 예약자명: ${name}
■ 연락처: ${phone}
■ 이메일: ${email}
■ 총 결제금액: ${finalPrice.toLocaleString()}원 (결제 완료)
${specialRequest ? `■ 요청사항: ${specialRequest}\n` : ''}
※ 예약이 정상적으로 확정되었습니다.
내 예약 내역 탭에서 확인 및 취소가 가능합니다.
===================================
  `.trim();
  
  // Trigger Javascript Alert
  alert(confirmationMessage);
  
  // Close Modals
  document.getElementById("booking-modal").style.display = "none";
  document.getElementById("detail-modal").style.display = "none";
  document.body.style.overflow = "auto";
  
  // Redirect to Bookings View Tab
  document.getElementById("tab-bookings").click();
  showToast("예약이 정상적으로 완료되었습니다!", "success");
}

// 8. Render Bookings from LocalStorage
function renderBookings() {
  const container = document.getElementById("bookings-list-container");
  container.innerHTML = "";
  
  const bookings = JSON.parse(localStorage.getItem("stayfit_bookings")) || [];
  
  if (bookings.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon"><i class="fa-solid fa-calendar-xmark"></i></div>
        <h3>예약 내역이 없습니다</h3>
        <p>StayFit에서 마음에 쏙 드는 맞춤형 숙소를 탐색하고 예약을 시작해 보세요.</p>
        <button class="btn-empty-action" onclick="document.getElementById('tab-search').click();">숙소 검색하러 가기</button>
      </div>
    `;
    return;
  }
  
  bookings.forEach(booking => {
    const card = document.createElement("div");
    card.className = "booking-card";
    
    card.innerHTML = `
      <img class="booking-card-img" src="${booking.hotelImg}" alt="${booking.hotelName}">
      <div class="booking-card-details">
        <div class="booking-card-header">
          <span class="booking-code">예약번호: ${booking.code}</span>
          <span class="booking-status"><i class="fa-solid fa-circle-check"></i> 예약 확정</span>
        </div>
        
        <div class="booking-card-body">
          <h3 class="booking-hotel-name">${booking.hotelName}</h3>
          <div class="booking-room-name">${booking.roomName}</div>
          <div class="booking-dates-info">
            <span><i class="fa-regular fa-calendar"></i> ${booking.checkin} ~ ${booking.checkout} (${booking.nights}박)</span>
            <span><i class="fa-solid fa-users"></i> ${booking.guests}</span>
          </div>
        </div>
        
        <div class="booking-card-footer">
          <div class="booking-guest-info">
            예약자: <strong>${booking.bookerName}</strong> (${booking.bookerPhone})
          </div>
          <div style="display: flex; align-items: center; gap: 16px;">
            <div class="booking-price">${booking.totalPaid.toLocaleString()}원</div>
            <button class="btn-cancel-booking" onclick="cancelBooking('${booking.code}')">예약 취소</button>
          </div>
        </div>
      </div>
    `;
    
    container.appendChild(card);
  });
}

// 8b. Cancel Reservation
function cancelBooking(code) {
  const isConfirmed = confirm("정말 이 예약을 취소하시겠습니까?\n취소 후에는 복구할 수 없습니다.");
  
  if (isConfirmed) {
    let bookings = JSON.parse(localStorage.getItem("stayfit_bookings")) || [];
    bookings = bookings.filter(b => b.code !== code);
    localStorage.setItem("stayfit_bookings", JSON.stringify(bookings));
    
    renderBookings();
    showToast("예약이 성공적으로 취소되었습니다.", "success");
  }
}

// 9. Toast Notification Helper
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  const icon = type === "success" 
    ? '<i class="fa-solid fa-circle-check"></i>' 
    : '<i class="fa-solid fa-circle-xmark"></i>';
    
  toast.innerHTML = `
    ${icon}
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.style.animation = "fadeIn 0.3s reverse forwards";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}
