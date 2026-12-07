// Static Vietnamese news data & intentionally careless/inaccessible interactions

const ARTICLES = {
  1: {
    category: "Thời sự",
    title: "TP.HCM mở rộng mạng lưới xe buýt điện kết nối tuyến Metro số 1 dịp cuối năm 2026",
    meta: "Thứ Ba, 08/12/2026 - 08:15 | Phóng viên Minh Khôi",
    lead: "Hàng chục phương tiện xe buýt chạy điện mới chính thức được bổ sung vào các tuyến gom khách quanh nhà ga tuyến Metro số 1, kỳ vọng giảm áp lực ùn tắc khu vực cửa ngõ phía Đông trong mùa cao điểm cuối năm.",
    image: "images/metro-hcmc.svg",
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
    caption: "Thí sinh có thêm nhiều lựa chọn ngành học gắn liền với nhu cầu nhân lực giai đoạn mới.",
    paragraphs: [
      "Theo thông tin công bố bước đầu, các trường tiếp tục duy trì đa dạng phương thức xét tuyển gồm điểm thi tốt nghiệp THPT, điểm kỳ thi đánh giá năng lực và xét tuyển kết hợp chứng chỉ ngoại ngữ quốc tế.",
      "Nhiều trường nhấn mạnh sẽ đơn giản hóa quy đổi điểm giữa các tổ hợp để giúp thí sinh dễ dàng so sánh và đăng ký nguyện vọng phù hợp với năng lực của bản thân.",
      "Các chuyên gia hướng nghiệp khuyên học sinh lớp 12 cần theo dõi sát thông báo chính thức từ cổng thông tin của từng trường, đồng thời tìm hiểu kỹ chương trình đào tạo thay vì chỉ chạy theo xu hướng ngắn hạn."
    ]
  }
};

// ANTI-PATTERN: Auto-advancing hero slider with no pause/stop button & no reduced-motion check
let currentSlide = 0;
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".c-dot");

function goSlide(idx) {
  if (!slides.length) return;
  slides[currentSlide].classList.remove("active");
  if (dots[currentSlide]) dots[currentSlide].classList.remove("active");
  currentSlide = idx;
  slides[currentSlide].classList.add("active");
  if (dots[currentSlide]) dots[currentSlide].classList.add("active");
}

if (slides.length > 1) {
  setInterval(function () {
    const next = (currentSlide + 1) % slides.length;
    goSlide(next);
  }, 4000);
}

// Navigation & article opening via JS onclick (breaks middle-click, right-click, keyboard)
function openArticle(id) {
  window.location.href = "article.html?id=" + id;
}

// ANTI-PATTERN: Unexpected change of context on <select> onchange
function jumpCategory(val) {
  if (!val) return;
  if (val.indexOf(".html") !== -1) {
    window.location.href = val;
  } else {
    filterNews(val, null);
    window.scrollTo(0, 480);
  }
}

// Category filter with no screen reader announcement (no aria-live)
function filterNews(category, clickedEl) {
  const cards = document.querySelectorAll(".news-card");
  if (!cards.length) return;

  cards.forEach(function (card) {
    if (category === "all" || card.getAttribute("data-cat") === category) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });

  if (clickedEl) {
    const siblings = clickedEl.parentElement.children;
    for (let i = 0; i < siblings.length; i++) {
      siblings[i].classList.remove("active");
    }
    clickedEl.classList.add("active");
  }
}

// Search with cryptic alert
function doSearch() {
  const input = document.getElementById("searchInput");
  if (!input) return;
  const q = input.value.trim().toLowerCase();
  if (!q) {
    input.classList.add("input-error");
    return;
  }
  input.classList.remove("input-error");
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
    if (found === 0) {
      alert("Không có kết quả!");
    }
  } else {
    window.location.href = "index.html";
  }
}

// Fake video toggle (mouse-only div control)
let videoPlaying = true;
function toggleFakeVideo() {
  const canvas = document.getElementById("videoCanvas");
  const prog = document.getElementById("videoProgress");
  if (!canvas || !prog) return;
  videoPlaying = !videoPlaying;
  canvas.style.animationPlayState = videoPlaying ? "running" : "paused";
  prog.style.animationPlayState = videoPlaying ? "running" : "paused";
}

// ANTI-PATTERN: Form validation uses ONLY red border + unassociated error text
function submitNewsletter() {
  const name = document.getElementById("subName");
  const email = document.getElementById("subEmail");
  const cap = document.getElementById("subCaptcha");
  const err = document.getElementById("subError");

  let bad = false;
  [name, email, cap].forEach(function (el) {
    el.classList.remove("input-error");
  });

  if (!name.value.trim()) {
    name.classList.add("input-error");
    bad = true;
  }
  if (!email.value.includes("@")) {
    email.classList.add("input-error");
    bad = true;
  }
  if (cap.value.trim().toUpperCase() !== "7K9M2") {
    cap.classList.add("input-error");
    bad = true;
  }

  if (bad) {
    err.style.display = "block";
    return;
  }

  err.style.display = "none";
  alert("Đăng ký thành công!");
  name.value = "";
  email.value = "";
  cap.value = "";
}

function submitPoll() {
  const checked = document.querySelector('input[name="poll"]:checked');
  const res = document.getElementById("pollResult");
  if (!checked) {
    alert("Lỗi!");
    return;
  }
  res.innerText = "Cảm ơn bạn đã bình chọn (Tổng: 1.428 lượt).";
}

// ANTI-PATTERN: Intrusive timed popup modal with no focus management, no focus trap, no Esc key close
function openModal() {
  const m = document.getElementById("promoModal");
  if (m) m.classList.add("open");
}

function closeModal() {
  const m = document.getElementById("promoModal");
  if (m) m.classList.remove("open");
}

function submitModalEmail() {
  const input = document.getElementById("modalEmail");
  if (!input.value.includes("@")) {
    input.classList.add("input-error");
    return;
  }
  input.classList.remove("input-error");
  alert("Đã gửi ưu đãi đến email của bạn!");
  closeModal();
}

// Auto-trigger popup modal after 6 seconds on homepage
if (document.getElementById("newsGrid")) {
  setTimeout(function () {
    openModal();
  }, 6000);
}

// Populate article.html dynamically
(function loadArticlePage() {
  const titleEl = document.getElementById("artTitle");
  if (!titleEl) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"), 10) || 1;
  const art = ARTICLES[id] || ARTICLES[1];

  document.getElementById("artBreadcrumb").innerText = "Trang chủ > " + art.category;
  titleEl.innerText = art.title;
  document.getElementById("artMeta").innerText = art.meta;
  document.getElementById("artLead").innerText = art.lead;
  document.getElementById("artImage").src = art.image;
  document.getElementById("artCaption").innerText = art.caption;

  const bodyEl = document.getElementById("artBody");
  bodyEl.innerHTML = "";
  art.paragraphs.forEach(function (text) {
    const p = document.createElement("p");
    p.innerText = text;
    bodyEl.appendChild(p);
  });
})();

function postComment() {
  const name = document.getElementById("cmtName");
  const text = document.getElementById("cmtText");
  const cap = document.getElementById("cmtCaptcha");
  const err = document.getElementById("commentError");

  let bad = false;
  [name, text, cap].forEach(function (el) {
    el.classList.remove("input-error");
  });

  if (!name.value.trim()) {
    name.classList.add("input-error");
    bad = true;
  }
  if (!text.value.trim()) {
    text.classList.add("input-error");
    bad = true;
  }
  if (cap.value.trim().toUpperCase() !== "7K9M2") {
    cap.classList.add("input-error");
    bad = true;
  }

  if (bad) {
    err.style.display = "block";
    return;
  }

  err.style.display = "none";
  const list = document.getElementById("commentList");
  const item = document.createElement("div");
  item.className = "comment-item";
  item.innerHTML =
    '<div class="comment-author">' +
    name.value +
    " • Vừa xong</div>" +
    '<div class="comment-text">' +
    text.value +
    "</div>";
  list.insertBefore(item, list.firstChild);

  name.value = "";
  text.value = "";
  cap.value = "";
}
