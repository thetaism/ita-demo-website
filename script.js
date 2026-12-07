// Accessible Vietnamese news portal interactions - WCAG 2.2 A & AA compliant

const ARTICLES = {
  1: {
    category: "Thời sự",
    title: "TP.HCM mở rộng mạng lưới xe buýt điện kết nối tuyến Metro số 1 dịp cuối năm 2026",
    meta: "Thứ Ba, 08/12/2026 - 08:15 | Phóng viên Minh Khôi",
    lead: "Hàng chục phương tiện xe buýt chạy điện mới chính thức được bổ sung vào các tuyến gom khách quanh nhà ga tuyến Metro số 1, kỳ vọng giảm áp lực ùn tắc khu vực cửa ngõ phía Đông trong mùa cao điểm cuối năm.",
    image: "images/metro-hcmc.svg",
    imageAlt: "Minh họa tuyến đường sắt đô thị Metro số 1 trên cao và xe buýt điện trung chuyển tại TP.HCM",
    caption: "Tuyến đường sắt đô thị kết hợp xe buýt điện trung chuyển giúp rút ngắn thời gian di chuyển vào trung tâm.",
    paragraphs: [
      "Theo Sở Giao thông vận tải thành phố, mạng lưới 17 tuyến xe buýt điện kết nối trực tiếp đến các nhà ga trên cao và ga ngầm đã ghi nhận lượng hành khách tăng đều qua từng tháng. Trong tháng 12, đơn vị vận hành tiếp tục tăng tần suất vào khung giờ cao điểm sáng và chiều nhằm phục vụ nhu cầu đi làm, đi học và mua sắm tăng mạnh.",
      "Các phương tiện mới được trang bị hệ thống thanh toán không tiền mặt, bảng điện tử hiển thị lộ trình và khu vực ưu tiên. Tuy nhiên, nhiều hành khách phản ánh các trạm chờ ở một số tuyến đường nhánh vẫn còn thiếu mái che và biển báo thông tin cỡ lớn.",
      "Chuyên gia giao thông đô thị nhận định việc đồng bộ giữa metro, xe buýt điện và các bãi gửi xe cá nhân quanh nhà ga sẽ là yếu tố then chốt giúp thay đổi thói quen di chuyển của người dân trong giai đoạn 2027 - 2030."
    ]
  },
  2: {
    category: "Kinh doanh",
    title: "Xuất khẩu cà phê Việt Nam lập kỷ lục mới, giá nông sản tiếp tục biến động mạnh",
    meta: "Thứ Ba, 08/12/2026 - 07:50 | Ngọc Hân",
    lead: "Nguồn cung toàn cầu thắt chặt cùng nhu cầu nhập khẩu tăng cao từ thị trường châu Âu và Đông Bắc Á giúp kim ngạch xuất khẩu cà phê Việt Nam thiết lập cột mốc chưa từng có.",
    image: "images/coffee-export.svg",
    imageAlt: "Minh họa hạt cà phê và biểu đồ mũi tên tăng trưởng xuất khẩu cà phê Việt Nam",
    caption: "Giá cà phê Robusta nội địa duy trì ở vùng cao trong giai đoạn thu hoạch rộ.",
    paragraphs: [
      "Ghi nhận tại các tỉnh Tây Nguyên như Đắk Lắk, Lâm Đồng và Gia Lai, hoạt động thu mua cà phê niên vụ mới diễn ra sôi động ngay từ đầu tháng 12. Nhiều doanh nghiệp chế biến sâu cho biết đơn hàng xuất khẩu đã kín lịch giao đến hết quý I năm sau.",
      "Bên cạnh yếu tố giá thuận lợi, các hiệp hội ngành hàng lưu ý nông dân và hợp tác xã cần đặc biệt quan tâm đến tiêu chuẩn truy xuất nguồn gốc, quy định chống phá rừng và chất lượng phơi sấy nhằm giữ vững thị phần tại các thị trường khó tính.",
      "Các chuyên gia nông nghiệp dự báo giá cà phê và hồ tiêu sẽ còn nhiều phiên điều chỉnh đan xen do tác động của thời tiết cực đoan tại Nam Mỹ và biến động tỷ giá quốc tế."
    ]
  },
  3: {
    category: "Công nghệ",
    title: "Các doanh nghiệp công nghệ trong nước đẩy mạnh ứng dụng trí tuệ nhân tạo vào quản lý đô thị",
    meta: "Thứ Ba, 08/12/2026 - 07:30 | Hoàng Nam",
    lead: "Nhiều nền tảng trí tuệ nhân tạo do kỹ sư Việt Nam phát triển đang được tích hợp vào hệ thống giám sát giao thông, cảnh báo ngập lụt và quản lý chiếu sáng thông minh.",
    image: "images/ai-city.svg",
    imageAlt: "Minh họa vi mạch trí tuệ nhân tạo kết nối hệ thống điều hành đô thị thông minh",
    caption: "Hạ tầng dữ liệu và mô hình AI giúp cơ quan điều hành phản ứng nhanh hơn với các sự cố đô thị.",
    paragraphs: [
      "Tại diễn đàn chuyển đổi số đô thị vừa diễn ra, đại diện nhiều công ty công nghệ cho biết các mô hình thị giác máy tính hiện có thể phân tích lưu lượng xe theo thời gian thực để tự động điều chỉnh chu kỳ đèn tín hiệu tại các nút giao trọng điểm.",
      "Ngoài lĩnh vực giao thông, AI còn được ứng dụng trong việc tổng hợp phản ánh hiện trường của người dân, tự động phân loại sự cố hạ tầng và điều phối đơn vị xử lý trong thời gian ngắn hơn đáng kể so với quy trình thủ công.",
      "Dù vậy, bài toán về chuẩn hóa dữ liệu mở, bảo mật thông tin cá nhân và khả năng tiếp cận của người dân lớn tuổi đối với các dịch vụ công trực tuyến vẫn là thách thức cần ưu tiên giải quyết."
    ]
  },
  4: {
    category: "Thể thao",
    title: "Đội tuyển Việt Nam tích cực chuẩn bị cho giải đấu khu vực với nhiều gương mặt trẻ",
    meta: "Thứ Ba, 08/12/2026 - 06:45 | Quang Vinh",
    lead: "Ban huấn luyện đội tuyển quốc gia đang đẩy cao cường độ tập luyện chiến thuật và trao cơ hội thể hiện cho nhiều cầu thủ U23 có phong độ ấn tượng tại giải quốc nội.",
    image: "images/football.svg",
    imageAlt: "Minh họa sân cỏ và áo đấu đỏ sao vàng của đội tuyển bóng đá Việt Nam",
    caption: "Không khí tập luyện khẩn trương của đội tuyển trước thềm giải đấu khu vực.",
    paragraphs: [
      "Trong các buổi tập gần đây, ban huấn luyện chú trọng rèn khả năng phối hợp nhóm nhỏ ở khu vực trung tuyến và các phương án chống phản công nhanh. Sự cạnh tranh lành mạnh giữa các cựu binh và nhóm cầu thủ trẻ tạo ra bầu không khí tích cực trong toàn đội.",
      "Theo kế hoạch, đội tuyển sẽ có thêm hai trận đấu tập kín để rà soát lực lượng và hoàn thiện bộ khung chính thức trước khi chốt danh sách lên đường thi đấu.",
      "Người hâm mộ kỳ vọng luồng gió mới từ lớp cầu thủ trẻ sẽ giúp lối chơi của đội tuyển trở nên tốc độ, đa dạng và giàu sức chiến đấu hơn."
    ]
  },
  5: {
    category: "Đời sống",
    title: "Cảnh báo triều cường kết hợp mưa trái mùa gây ngập cục bộ nhiều tuyến đường ven sông",
    meta: "Thứ Ba, 08/12/2026 - 06:10 | Thu Thảo",
    lead: "Đài khí tượng thủy văn khu vực Nam Bộ dự báo mực nước tại các trạm vùng hạ lưu sông Sài Gòn - Đồng Nai tiếp tục lên cao trong 2 ngày tới, trùng vào khung giờ tan tầm.",
    image: "images/flood-weather.svg",
    imageAlt: "Minh họa mưa lớn và tuyến đường ven sông bị ngập nước",
    caption: "Một số tuyến đường trũng thấp ven kênh rạch có nguy cơ ngập nước vào chiều tối.",
    paragraphs: [
      "Mực nước đỉnh triều dự kiến xuất hiện trong khoảng từ 17 giờ đến 19 giờ, kết hợp với các đợt mưa dông cục bộ có thể gây khó khăn cho việc lưu thông của người dân tại nhiều khu vực thấp trũng.",
      "Lực lượng chức năng khuyến cáo người điều khiển xe máy và ô tô chủ động theo dõi bản tin giao thông, lựa chọn lộ trình thay thế và hạn chế đi vào các đoạn đường có cảnh báo nước sâu để tránh hư hỏng phương tiện.",
      "Các đơn vị thoát nước đô thị đã bố trí máy bơm di động và nhân lực túc trực tại những điểm thường xuyên xảy ra ngập để khơi thông dòng chảy kịp thời."
    ]
  },
  6: {
    category: "Giải trí",
    title: "Lễ hội âm nhạc cuối năm tại trung tâm thành phố thu hút hàng chục nghìn khán giả",
    meta: "Thứ Hai, 07/12/2026 - 21:20 | Hải Yến",
    lead: "Không gian phố đi bộ và công viên ven sông trở nên sôi động suốt ba đêm cuối tuần với chuỗi tiết mục kết hợp giữa âm nhạc đương đại và nhạc cụ truyền thống.",
    image: "images/music-fest.svg",
    imageAlt: "Minh họa sân khấu lễ hội âm nhạc ngoài trời với ánh sáng và khán giả",
    caption: "Sân khấu ngoài trời rực rỡ ánh sáng thu hút đông đảo khán giả trẻ và du khách.",
    paragraphs: [
      "Sự kiện quy tụ hơn 25 ban nhạc, ca sĩ trẻ cùng các nhà sản xuất âm nhạc quốc tế, mang đến bầu không khí lễ hội rộn ràng chào đón mùa giáng sinh và năm mới.",
      "Ngoài khu vực sân khấu chính, ban tổ chức còn bố trí các gian hàng ẩm thực đường phố, triển lãm nghệ thuật thị giác và không gian trải nghiệm thủ công mỹ nghệ thu hút nhiều gia đình tham gia.",
      "Đại diện ngành du lịch đánh giá chuỗi lễ hội văn hóa - âm nhạc cuối năm góp phần kích cầu dịch vụ lưu trú, ẩm thực và quảng bá hình ảnh đô thị năng động đến du khách."
    ]
  },
  7: {
    category: "Giáo dục",
    title: "Nhiều trường đại học công bố phương án tuyển sinh sớm năm 2027 với các ngành công nghệ mới",
    meta: "Thứ Hai, 07/12/2026 - 19:00 | Thanh Tùng",
    lead: "Hàng loạt cơ sở giáo dục đại học lớn đã sớm giới thiệu dự kiến đề án tuyển sinh năm 2027, nổi bật là việc mở thêm các chuyên ngành bán dẫn, khoa học dữ liệu và năng lượng sạch.",
    image: "images/university.svg",
    imageAlt: "Minh họa khuôn viên trường đại học và mũ tốt nghiệp",
    caption: "Thí sinh có thêm nhiều lựa chọn ngành học gắn liền với nhu cầu nhân lực giai đoạn mới.",
    paragraphs: [
      "Theo thông tin công bố bước đầu, các trường tiếp tục duy trì đa dạng phương thức xét tuyển gồm điểm thi tốt nghiệp THPT, điểm kỳ thi đánh giá năng lực và xét tuyển kết hợp chứng chỉ ngoại ngữ quốc tế.",
      "Nhiều trường nhấn mạnh sẽ đơn giản hóa quy đổi điểm giữa các tổ hợp để giúp thí sinh dễ dàng so sánh và đăng ký nguyện vọng phù hợp với năng lực của bản thân.",
      "Các chuyên gia hướng nghiệp khuyên học sinh lớp 12 cần theo dõi sát thông báo chính thức từ cổng thông tin của từng trường, đồng thời tìm hiểu kỹ chương trình đào tạo thay vì chỉ chạy theo xu hướng ngắn hạn."
    ]
  }
};

// Accessible Hero Carousel (respects prefers-reduced-motion & has pause/prev/next controls)
let currentSlide = 0;
let carouselTimer = null;
let carouselPaused = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".c-dot");

function goSlide(idx) {
  if (!slides.length) return;
  slides[currentSlide].classList.remove("active");
  if (dots[currentSlide]) {
    dots[currentSlide].classList.remove("active");
    dots[currentSlide].setAttribute("aria-current", "false");
  }
  currentSlide = (idx + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  if (dots[currentSlide]) {
    dots[currentSlide].classList.add("active");
    dots[currentSlide].setAttribute("aria-current", "true");
  }
}

function nextSlide() {
  goSlide(currentSlide + 1);
}

function prevSlide() {
  goSlide(currentSlide - 1);
}

function startCarousel() {
  if (carouselTimer || slides.length <= 1 || carouselPaused) return;
  carouselTimer = setInterval(nextSlide, 6000);
}

function stopCarousel() {
  if (carouselTimer) {
    clearInterval(carouselTimer);
    carouselTimer = null;
  }
}

function toggleCarouselAutoplay() {
  const btn = document.getElementById("carouselPauseBtn");
  carouselPaused = !carouselPaused;
  if (carouselPaused) {
    stopCarousel();
    if (btn) {
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = "Tiếp tục chuyển ảnh";
    }
  } else {
    startCarousel();
    if (btn) {
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "Tạm dừng chuyển ảnh";
    }
  }
}

if (slides.length > 1) {
  const pauseBtn = document.getElementById("carouselPauseBtn");
  if (carouselPaused && pauseBtn) {
    pauseBtn.setAttribute("aria-pressed", "true");
    pauseBtn.textContent = "Tiếp tục chuyển ảnh";
  } else {
    startCarousel();
  }
}

// Breaking News Ticker Pause/Resume Control (WCAG 2.2.2)
function toggleTicker() {
  const wrap = document.getElementById("breakingTicker");
  const btn = document.getElementById("tickerToggleBtn");
  if (!wrap || !btn) return;
  const isPaused = wrap.classList.toggle("paused");
  btn.setAttribute("aria-pressed", String(isPaused));
  btn.textContent = isPaused ? "Tiếp tục tin chạy" : "Tạm dừng tin chạy";
}

// Dropdown menu keyboard & click support
function toggleDropdown(triggerBtn) {
  const parent = triggerBtn.closest(".nav-has-dropdown");
  if (!parent) return;
  const willOpen = !parent.classList.contains("open");
  closeAllDropdowns();
  if (willOpen) {
    parent.classList.add("open");
    triggerBtn.setAttribute("aria-expanded", "true");
  }
}

function closeAllDropdowns() {
  document.querySelectorAll(".nav-has-dropdown").forEach(function (li) {
    li.classList.remove("open");
    const btn = li.querySelector(".nav-item");
    if (btn) btn.setAttribute("aria-expanded", "false");
  });
}

// Explicit button-triggered quick jump (no unexpected change on select onchange)
function jumpCategoryFromSelect() {
  const select = document.getElementById("quickJumpSelect");
  if (!select || !select.value) return;
  const val = select.value;
  if (val.indexOf(".html") !== -1) {
    window.location.href = val;
  } else {
    filterNews(val, null);
    const heading = document.getElementById("latest-news-heading");
    if (heading) heading.scrollIntoView({ behavior: "smooth" });
  }
}

// Category filter with live status announcement (WCAG 4.1.3)
function filterNews(category, clickedEl) {
  const cards = document.querySelectorAll(".news-card");
  if (!cards.length) return;

  let shown = 0;
  cards.forEach(function (card) {
    if (category === "all" || card.getAttribute("data-cat") === category) {
      card.style.display = "flex";
      shown++;
    } else {
      card.style.display = "none";
    }
  });

  if (clickedEl && clickedEl.parentElement) {
    const group = clickedEl.closest(".filter-tabs, .nav-list");
    if (group) {
      group.querySelectorAll(".active").forEach(function (el) {
        el.classList.remove("active");
        if (el.hasAttribute("aria-pressed")) el.setAttribute("aria-pressed", "false");
      });
    }
    clickedEl.classList.add("active");
    if (clickedEl.hasAttribute("aria-pressed")) clickedEl.setAttribute("aria-pressed", "true");
  }

  const status = document.getElementById("filterStatus");
  if (status) {
    status.textContent = "Đang hiển thị " + shown + " bài viết.";
  }
}

// Accessible Search
function doSearch(event) {
  if (event) event.preventDefault();
  const input = document.getElementById("searchInput");
  if (!input) return;
  const q = input.value.trim().toLowerCase();
  const status = document.getElementById("filterStatus");

  if (!q) {
    input.classList.add("input-error");
    input.setAttribute("aria-invalid", "true");
    if (status) status.textContent = "Vui lòng nhập từ khóa để tìm kiếm bài viết.";
    input.focus();
    return;
  }

  input.classList.remove("input-error");
  input.setAttribute("aria-invalid", "false");

  const cards = document.querySelectorAll(".news-card");
  if (cards.length) {
    let found = 0;
    cards.forEach(function (card) {
      if (card.innerText.toLowerCase().indexOf(q) !== -1) {
        card.style.display = "flex";
        found++;
      } else {
        card.style.display = "none";
      }
    });
    if (status) {
      status.textContent =
        found > 0
          ? 'Tìm thấy ' + found + ' bài viết cho từ khóa "' + input.value.trim() + '".'
          : 'Không tìm thấy bài viết nào cho từ khóa "' + input.value.trim() + '".';
    }
  } else {
    window.location.href = "index.html";
  }
}

// Accessible Pagination feedback
function selectPage(pageNum, btnEl) {
  const buttons = document.querySelectorAll(".page-btn");
  buttons.forEach(function (b) {
    b.classList.remove("active");
    b.removeAttribute("aria-current");
  });
  if (btnEl && btnEl.textContent.trim() === String(pageNum)) {
    btnEl.classList.add("active");
    btnEl.setAttribute("aria-current", "page");
  } else if (buttons[pageNum - 1]) {
    buttons[pageNum - 1].classList.add("active");
    buttons[pageNum - 1].setAttribute("aria-current", "page");
  }
  const status = document.getElementById("filterStatus");
  if (status) status.textContent = "Đang xem trang " + pageNum + " của danh sách tin tức.";
}

// Accessible Video Bulletin controls (starts paused, captions visible, transcript available)
let videoPlaying = false;
let videoMuted = false;

function toggleFakeVideo() {
  const btn = document.getElementById("videoPlayBtn");
  const statusText = document.getElementById("videoStatusText");
  if (!btn || !statusText) return;
  videoPlaying = !videoPlaying;
  btn.setAttribute("aria-pressed", String(videoPlaying));
  btn.textContent = videoPlaying ? "❚❚ Tạm dừng" : "▶ Phát";
  statusText.textContent = videoPlaying
    ? "ĐANG PHÁT: Toàn cảnh giao thông đô thị cuối năm"
    : "ĐÃ TẠM DỪNG: Toàn cảnh giao thông đô thị cuối năm";
}

function toggleFakeMute() {
  const btn = document.getElementById("videoMuteBtn");
  if (!btn) return;
  videoMuted = !videoMuted;
  btn.setAttribute("aria-pressed", String(videoMuted));
  btn.textContent = videoMuted ? "🔇 Bật tiếng" : "🔊 Tắt tiếng";
}

// Accessible Newsletter Validation (descriptive text errors, aria-invalid, focus first invalid field)
function submitNewsletter(event) {
  if (event) event.preventDefault();
  const name = document.getElementById("subName");
  const email = document.getElementById("subEmail");
  const cap = document.getElementById("subCaptcha");
  const err = document.getElementById("subError");

  const errors = [];
  let firstInvalid = null;

  [name, email, cap].forEach(function (el) {
    el.classList.remove("input-error");
    el.setAttribute("aria-invalid", "false");
  });

  if (!name.value.trim()) {
    name.classList.add("input-error");
    name.setAttribute("aria-invalid", "true");
    errors.push("Vui lòng nhập họ và tên.");
    firstInvalid = firstInvalid || name;
  }
  if (!email.value.trim() || !email.value.includes("@")) {
    email.classList.add("input-error");
    email.setAttribute("aria-invalid", "true");
    errors.push("Vui lòng nhập địa chỉ email hợp lệ (ví dụ: ten@example.com).");
    firstInvalid = firstInvalid || email;
  }
  if (cap.value.trim().toUpperCase() !== "7K9M2") {
    cap.classList.add("input-error");
    cap.setAttribute("aria-invalid", "true");
    errors.push("Mã xác nhận chưa chính xác (nhập 7K9M2).");
    firstInvalid = firstInvalid || cap;
  }

  if (errors.length) {
    err.textContent = errors.join(" ");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  err.textContent = "";
  const status = document.getElementById("filterStatus");
  if (status) status.textContent = "Đăng ký nhận bản tin thành công!";
  err.style.color = "#1b5e20";
  err.textContent = "Đăng ký nhận bản tin thành công!";
  name.value = "";
  email.value = "";
  cap.value = "";
}

// Accessible Poll Submission
function submitPoll(event) {
  if (event) event.preventDefault();
  const checked = document.querySelector('input[name="poll"]:checked');
  const res = document.getElementById("pollResult");
  if (!res) return;

  if (!checked) {
    res.style.color = "#b71c1c";
    res.textContent = "Vui lòng chọn một phương án trước khi biểu quyết.";
    const firstRadio = document.getElementById("poll-1");
    if (firstRadio) firstRadio.focus();
    return;
  }
  res.style.color = "#1b5e20";
  res.textContent = "Cảm ơn bạn đã bình chọn (Tổng: 1.428 lượt).";
}

// Accessible Modal Dialog with focus management, focus trap, and Escape key close
let lastFocusedBeforeModal = null;

function getModalFocusableElements(modal) {
  return modal.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
}

function openModal(triggerEl) {
  const modal = document.getElementById("promoModal");
  if (!modal) return;
  lastFocusedBeforeModal = triggerEl || document.activeElement;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  const firstInput = modal.querySelector("#modalEmail") || modal.querySelector("#modalCloseBtn");
  if (firstInput) firstInput.focus();
}

function closeModal() {
  const modal = document.getElementById("promoModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
    lastFocusedBeforeModal.focus();
  }
}

document.addEventListener("keydown", function (e) {
  const modal = document.getElementById("promoModal");
  if (modal && modal.classList.contains("open")) {
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key === "Tab") {
      const focusables = getModalFocusableElements(modal);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  } else if (e.key === "Escape") {
    closeAllDropdowns();
  }
});

// Close modal when clicking backdrop
const promoModalEl = document.getElementById("promoModal");
if (promoModalEl) {
  promoModalEl.addEventListener("click", function (e) {
    if (e.target === promoModalEl) closeModal();
  });
}

function submitModalEmail(event) {
  if (event) event.preventDefault();
  const input = document.getElementById("modalEmail");
  const err = document.getElementById("modalError");
  if (!input || !err) return;

  if (!input.value.trim() || !input.value.includes("@")) {
    input.classList.add("input-error");
    input.setAttribute("aria-invalid", "true");
    err.textContent = "Vui lòng nhập địa chỉ email hợp lệ.";
    input.focus();
    return;
  }

  input.classList.remove("input-error");
  input.setAttribute("aria-invalid", "false");
  err.textContent = "";
  input.value = "";
  closeModal();
}

// Populate article.html dynamically with proper page title & image alt
(function loadArticlePage() {
  const titleEl = document.getElementById("artTitle");
  if (!titleEl) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"), 10) || 1;
  const art = ARTICLES[id] || ARTICLES[1];

  document.title = art.title + " - Tin Nhanh 247";
  document.getElementById("artBreadcrumb").textContent = art.category;
  titleEl.textContent = art.title;
  document.getElementById("artMeta").textContent = art.meta;
  document.getElementById("artLead").textContent = art.lead;

  const imgEl = document.getElementById("artImage");
  imgEl.src = art.image;
  imgEl.alt = art.imageAlt;
  document.getElementById("artCaption").textContent = art.caption;

  const bodyEl = document.getElementById("artBody");
  bodyEl.innerHTML = "";
  art.paragraphs.forEach(function (text) {
    const p = document.createElement("p");
    p.textContent = text;
    bodyEl.appendChild(p);
  });
})();

function shareFeedback(msg) {
  const el = document.getElementById("shareStatus");
  if (el) el.textContent = msg;
}

// Accessible Comment Submission
function postComment(event) {
  if (event) event.preventDefault();
  const name = document.getElementById("cmtName");
  const text = document.getElementById("cmtText");
  const cap = document.getElementById("cmtCaptcha");
  const err = document.getElementById("commentError");
  const status = document.getElementById("commentStatus");

  const errors = [];
  let firstInvalid = null;

  [name, text, cap].forEach(function (el) {
    el.classList.remove("input-error");
    el.setAttribute("aria-invalid", "false");
  });

  if (!name.value.trim()) {
    name.classList.add("input-error");
    name.setAttribute("aria-invalid", "true");
    errors.push("Vui lòng nhập tên của bạn.");
    firstInvalid = firstInvalid || name;
  }
  if (!text.value.trim()) {
    text.classList.add("input-error");
    text.setAttribute("aria-invalid", "true");
    errors.push("Vui lòng nhập nội dung bình luận.");
    firstInvalid = firstInvalid || text;
  }
  if (cap.value.trim().toUpperCase() !== "7K9M2") {
    cap.classList.add("input-error");
    cap.setAttribute("aria-invalid", "true");
    errors.push("Mã xác nhận chưa chính xác (nhập 7K9M2).");
    firstInvalid = firstInvalid || cap;
  }

  if (errors.length) {
    err.textContent = errors.join(" ");
    if (status) status.textContent = "";
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  err.textContent = "";
  const list = document.getElementById("commentList");
  const item = document.createElement("article");
  item.className = "comment-item";

  const authorDiv = document.createElement("div");
  authorDiv.className = "comment-author";
  authorDiv.textContent = name.value.trim() + " • Vừa xong";

  const textP = document.createElement("p");
  textP.className = "comment-text";
  textP.textContent = text.value.trim();

  item.appendChild(authorDiv);
  item.appendChild(textP);
  list.insertBefore(item, list.firstChild);

  if (status) status.textContent = "Đã gửi bình luận của bạn thành công.";
  name.value = "";
  text.value = "";
  cap.value = "";
}
