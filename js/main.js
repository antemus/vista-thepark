/**
 * 문수로 비스타 더파크 - 공식 홈페이지 라우터, 슬라이더, 팝업 및 방문예약(이룬다CRM 연동) 스크립트
 */

document.addEventListener("DOMContentLoaded", function () {
  // 1. 초기 팝업 상태 확인 (1일 동안 보지 않음 처리)
  initOfficialPopups();

  // 2. 메인 히어로 비주얼 슬라이더
  initHeroSlider();

  // 3. 모바일 슬라이드 드로어 메뉴
  initMobileDrawer();

  // 4. 방문예약 폼 초기화 (기본 방문일 설정, 3칸 전화번호 자동 포커스 이동, 이룬다CRM 전송)
  initVisitReservationForms();

  // 5. 모달 및 라이트박스 제어
  initModalsAndLightbox();

  // 6. 관리자 패널 초기화 (Ctrl+Shift+A 또는 푸터 관리자 버튼)
  initAdminDashboard();

  // 7. 초기 URL 경로(/76, /104 등)에 맞춰 페이지 렌더링
  handleRouteRender(window.location.pathname, false);

  window.addEventListener("popstate", function () {
    handleRouteRender(window.location.pathname, false);
  });
});

/* =========================================================
   1. OFFICIAL POPUPS (견본주택 방문예약 팝업 + 정식홈페이지 팝업 3종 제어)
   ========================================================= */
const POPUP_STORAGE_KEY = "hide_munsuro_popup83_v3";

function initOfficialPopups() {
  const container = document.getElementById("mainPopupContainer");
  if (!container) return;
  const hideUntil = localStorage.getItem(POPUP_STORAGE_KEY);
  if (hideUntil && Number(hideUntil) > Date.now()) {
    container.style.display = "none";
  } else {
    container.style.display = "flex";
  }
}

function closeAllPopups() {
  const container = document.getElementById("mainPopupContainer");
  if (container) container.style.display = "none";
}

function hideAllPopupsForOneDay() {
  const tomorrow = Date.now() + 24 * 60 * 60 * 1000;
  localStorage.setItem(POPUP_STORAGE_KEY, String(tomorrow));
  closeAllPopups();
}

function checkPopupContainerVisibility() {
  const container = document.getElementById("mainPopupContainer");
  if (!container) return;
  const hideUntil = localStorage.getItem(POPUP_STORAGE_KEY);
  if (hideUntil && Number(hideUntil) > Date.now()) {
    container.style.display = "none";
  } else {
    container.style.display = "flex";
  }
}

/* =========================================================
   2. HERO SLIDER (정식 홈페이지 100vh 풀스크린 + 줌 애니메이션 + 프로그레스 바)
   ========================================================= */
function initHeroSlider() {
  const slides = document.querySelectorAll(".mainvisual .hero-slide");
  const prevBtn = document.getElementById("heroPrevBtn");
  const nextBtn = document.getElementById("heroNextBtn");
  const currentNumEl = document.getElementById("heroCurrentNum");
  const progressBarEl = document.getElementById("heroProgressBar");
  if (!slides.length) return;

  let currentIndex = 0;
  let timer = null;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach(function (s, idx) {
      s.classList.toggle("active", idx === currentIndex);
    });
    if (currentNumEl) {
      currentNumEl.textContent = String(currentIndex + 1).padStart(2, "0");
    }
    if (progressBarEl) {
      const ratio = (currentIndex + 1) / slides.length;
      progressBarEl.style.transform = `scaleX(${ratio})`;
    }
  }

  function startAutoSlide() {
    stopAutoSlide();
    timer = setInterval(function () {
      showSlide(currentIndex + 1);
    }, 5000);
  }

  function stopAutoSlide() {
    if (timer) clearInterval(timer);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      showSlide(currentIndex - 1);
      startAutoSlide();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      showSlide(currentIndex + 1);
      startAutoSlide();
    });
  }

  startAutoSlide();
}

/* =========================================================
   3. MOBILE SLIDE DRAWER MENU
   ========================================================= */
function initMobileDrawer() {
  const openBtn = document.getElementById("btnOpenMobileMenu");
  const closeBtn = document.getElementById("btnCloseMobileMenu");
  const drawer = document.getElementById("mobileDrawer");
  const overlay = document.getElementById("mobileDrawerOverlay");

  function openDrawer() {
    if (drawer) drawer.classList.add("open");
    if (overlay) overlay.classList.add("open");
  }

  function closeDrawer() {
    if (drawer) drawer.classList.remove("open");
    if (overlay) overlay.classList.remove("open");
  }

  if (openBtn) openBtn.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (overlay) overlay.addEventListener("click", closeDrawer);

  window.closeMobileDrawer = closeDrawer;
}

/* =========================================================
   4. SPA & OFFICIAL URL ROUTER (/, /76, /111 ... /104 완벽 호환)
   ========================================================= */
const PATH_REDIRECTS = {
  "/37": "/",
  "/39": "/76",
  "/47": "/79",
  "/89": "/125",
  "/90": "/125",
  "/128": "/129",
  "/92": "/132",
  "/97": "/138",
  "/info/overview": "/76",
  "/info/location-environment": "/111",
  "/info/loc-pr": "/112",
  "/info/premium": "/113",
  "/info/brand": "/114",
  "/info/direction": "/115",
  "/complex-info/special-plan": "/79",
  "/complex-info/gardening-pr": "/116",
  "/complex-info/plan": "/117",
  "/complex-info/layout": "/118",
  "/complex-info/community": "/119",
  "/complex-info/system": "/120",
  "/complex-info/telecom": "/121",
  "/space/unit": "/125",
  "/space/emodel": "/emodel-84a",
  "/space/interior": "/129",
  "/space/finish_list": "/131",
  "/sale-info/thedream": "/132",
  "/sale-info/schedule": "/133",
  "/sale-info/recruit": "/134",
  "/sale-info/supply": "/135",
  "/sale-info/stamp": "/136",
  "/customer/pr-video": "/138",
  "/customer/short-form": "/short-form",
  "/customer/youtube-pr": "/youtube-pr",
  "/customer/magazine": "/magazine",
  "/customer/event_win": "/139",
  "/customer/client": "/104"
};

function handleSpaLink(event, targetPath) {
  if (event) event.preventDefault();
  if (typeof window.closeMobileDrawer === "function") {
    window.closeMobileDrawer();
  }
  navigateToPage(targetPath);
  return false;
}

function navigateToPage(targetPath) {
  const normalized = PATH_REDIRECTS[targetPath] || targetPath || "/";
  if (window.location.pathname !== normalized) {
    window.history.pushState({ path: normalized }, "", normalized);
  }
  handleRouteRender(normalized, true);
}

function findPageConfig(pathname) {
  if (!typeof SITE_CONFIG || !SITE_CONFIG.menus) return null;
  for (let i = 0; i < SITE_CONFIG.menus.length; i++) {
    const group = SITE_CONFIG.menus[i];
    for (let j = 0; j < group.items.length; j++) {
      if (group.items[j].path === pathname) {
        return { group: group, item: group.items[j] };
      }
    }
  }
  return null;
}

function handleRouteRender(rawPath, scrollToTop) {
  const pathname = PATH_REDIRECTS[rawPath] || rawPath || "/";
  const homeView = document.getElementById("homeView");
  const subpageView = document.getElementById("subpageView");
  const popupContainer = document.getElementById("mainPopupContainer");

  // 해시(#admin) 접속 시 관리자 오픈
  if (window.location.hash === "#admin") {
    const adminModal = document.getElementById("adminModal");
    if (adminModal) adminModal.classList.add("active");
  }

  const found = findPageConfig(pathname);

  // 메인 페이지 ('/')
  if (!found || pathname === "/") {
    if (homeView) homeView.style.display = "block";
    if (subpageView) subpageView.style.display = "none";
    if (popupContainer) checkPopupContainerVisibility();
    const homeTitle = "문수로 비스타 더파크 분양 | 방문예약 1866-4660";
    const homeDesc = "울산 남구 무거동 문수로 비스타 더파크 분양안내. 선착순 동호지정, 평면도, 견본주택 방문예약 1866-4660";
    document.title = homeTitle;
    updatePageSeoTags("https://munsuro-vista-park.co.kr/", homeTitle, homeDesc);
    updateGnbActiveState(null);
    if (scrollToTop) window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  // 서브페이지 렌더링
  if (homeView) homeView.style.display = "none";
  if (subpageView) subpageView.style.display = "block";
  if (popupContainer) popupContainer.style.display = "none";

  const { group, item } = found;
  const subTitleFull = `문수로 비스타 더파크 ${item.title}${item.tabLabel ? " " + item.tabLabel : ""} | 대표번호 1866-4660`;
  const subDesc = item.subTitle || "울산 남구 무거동 문수로 비스타 더파크 분양안내. 선착순 동호지정, 평면도, 견본주택 방문예약 1866-4660";
  document.title = subTitleFull;
  updatePageSeoTags(`https://munsuro-vista-park.co.kr${pathname}`, subTitleFull, subDesc);
  updateGnbActiveState(group.defaultPath);

  // 상단 배너 텍스트
  const catEl = document.getElementById("subpageCategory");
  const titleEl = document.getElementById("subpageTitle");
  const subEl = document.getElementById("subpageSubtitle");
  if (catEl) catEl.textContent = group.title;
  if (titleEl) titleEl.textContent = item.tabLabel ? `${item.title} (${item.tabLabel})` : item.title;
  if (subEl) subEl.textContent = item.subTitle || "";

  // 2차 LNB 탭 바 렌더링
  const lnbList = document.getElementById("subpageLnbList");
  if (lnbList) {
    lnbList.innerHTML = "";
    group.items.forEach(function (navItem) {
      if (navItem.hiddenInNav) return;
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = navItem.path;
      a.textContent = navItem.title;
      const isCurrent =
        navItem.path === item.path ||
        (navItem.tabGroup && navItem.tabGroup === item.tabGroup);
      if (isCurrent) a.classList.add("active");
      a.addEventListener("click", function (e) {
        handleSpaLink(e, navItem.path);
      });
      li.appendChild(a);
      lnbList.appendChild(li);
    });
  }

  // 3차 탭 (평면정보 68㎡ / 84㎡A / 84㎡B, 인테리어 84㎡A / 84㎡B)
  const thirdTabsEl = document.getElementById("subpageThirdTabs");
  if (thirdTabsEl) {
    if (item.tabs && item.tabs.length) {
      thirdTabsEl.style.display = "flex";
      thirdTabsEl.innerHTML = "";
      item.tabs.forEach(function (t) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "third-tab-btn" + (t.path === item.path ? " active" : "");
        btn.textContent = t.label;
        btn.addEventListener("click", function () {
          navigateToPage(t.path);
        });
        thirdTabsEl.appendChild(btn);
      });
    } else {
      thirdTabsEl.style.display = "none";
      thirdTabsEl.innerHTML = "";
    }
  }

  // PDF 다운로드 버튼 렌더링 (마감재리스트 / 모집공고)
  const pdfContainer = document.getElementById("subpagePdfDownloads");
  if (pdfContainer) {
    if (item.pdfs && item.pdfs.length) {
      pdfContainer.style.display = "flex";
      pdfContainer.innerHTML = "";
      item.pdfs.forEach(function (pdf) {
        const a = document.createElement("a");
        a.href = pdf.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = "btn-pdf-download";
        a.innerHTML = `<span>📄 ${pdf.label}</span>`;
        pdfContainer.appendChild(a);
      });
    } else {
      pdfContainer.style.display = "none";
      pdfContainer.innerHTML = "";
    }
  }

  // 이미지 그래픽 컨테이너, 영상/VR 컨테이너 vs 방문예약 전용 컨테이너
  const videoContainer = document.getElementById("subpageVideosContainer");
  const imgContainer = document.getElementById("subpageImagesContainer");
  const resContainer = document.getElementById("subpageReservationContainer");
  const bottomCta = document.getElementById("subpageBottomCta");

  if (item.isReservationPage) {
    if (videoContainer) {
      videoContainer.style.display = "none";
      videoContainer.innerHTML = "";
    }
    if (imgContainer) {
      imgContainer.style.display = "none";
      imgContainer.innerHTML = "";
    }
    if (resContainer) resContainer.style.display = "block";
    if (bottomCta) bottomCta.style.display = "none";
  } else {
    if (resContainer) resContainer.style.display = "none";
    if (bottomCta) bottomCta.style.display = "flex";

    // 1) 유튜브 공식 영상 또는 360° E-모델하우스 VR 렌더링
    if (videoContainer) {
      videoContainer.innerHTML = "";
      if (item.videos && item.videos.length) {
        videoContainer.style.display = "flex";
        item.videos.forEach(function (v) {
          const card = document.createElement("div");
          card.className = "video-player-card";
          card.innerHTML = `
            <h3 class="video-player-title">🎬 ${escapeHtml(v.title)}</h3>
            <div class="video-aspect-box">
              <iframe
                src="${escapeHtml(v.embedUrl)}"
                title="${escapeHtml(v.title)}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen>
              </iframe>
            </div>
          `;
          videoContainer.appendChild(card);
        });
      } else if (item.vrEmbedUrl) {
        videoContainer.style.display = "flex";
        const card = document.createElement("div");
        card.className = "video-player-card";
        card.innerHTML = `
          <h3 class="video-player-title">🏠 ${escapeHtml(item.subTitle || item.title)} (마우스 또는 터치로 360° 회전하여 관람하세요)</h3>
          <div class="video-aspect-box vr-aspect">
            <iframe
              src="${escapeHtml(item.vrEmbedUrl)}"
              title="${escapeHtml(item.title)}"
              allow="fullscreen; xr-spatial-tracking"
              allowfullscreen>
            </iframe>
          </div>
        `;
        videoContainer.appendChild(card);
      } else {
        videoContainer.style.display = "none";
      }
    }

    // 2) 공식 고화질 그래픽 이미지 렌더링
    if (imgContainer) {
      imgContainer.innerHTML = "";
      if (item.images && item.images.length) {
        imgContainer.style.display = "flex";
        item.images.forEach(function (imgUrl) {
          const img = document.createElement("img");
          img.src = imgUrl;
          img.alt = `문수로 비스타 더파크 ${item.title}`;
          img.className = "subpage-graphic-img";
          img.addEventListener("click", function () {
            openLightbox(imgUrl);
          });
          imgContainer.appendChild(img);
        });
      } else {
        imgContainer.style.display = "none";
      }
    }
  }

  if (scrollToTop) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function updateGnbActiveState(groupDefaultPath) {
  const gnbLinks = document.querySelectorAll(".gnb-link");
  gnbLinks.forEach(function (link) {
    const href = link.getAttribute("href");
    link.classList.toggle("active", Boolean(groupDefaultPath && href === groupDefaultPath));
  });
}

function updatePageSeoTags(canonicalUrl, title, description) {
  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) canonicalEl.setAttribute("href", canonicalUrl);

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl && description) descEl.setAttribute("content", description);

  const ogUrlEl = document.querySelector('meta[property="og:url"]');
  if (ogUrlEl) ogUrlEl.setAttribute("content", canonicalUrl);

  const ogTitleEl = document.querySelector('meta[property="og:title"]');
  if (ogTitleEl && title) ogTitleEl.setAttribute("content", title);

  const ogDescEl = document.querySelector('meta[property="og:description"]');
  if (ogDescEl && description) ogDescEl.setAttribute("content", description);
}

/* =========================================================
   5. VISIT RESERVATION FORMS (방문예약 폼 -> 이룬다CRM 홈페이지 문의 연동)
   ========================================================= */
function initVisitReservationForms() {
  // 기본 방문예약 날짜를 내일(또는 오늘)로 자동 세팅
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const todayStr = `${yyyy}-${mm}-${dd}`;

  document.querySelectorAll('input[name="visitDate"]').forEach(function (dateInput) {
    if (!dateInput.value) {
      dateInput.value = todayStr;
    }
    dateInput.min = todayStr;
  });

  // 3칸 전화번호 숫자 필터 및 자동 다음 칸 이동
  document.querySelectorAll(".phone-triple-row").forEach(function (row) {
    const parts = row.querySelectorAll(".phone-part");
    parts.forEach(function (input, idx) {
      input.addEventListener("input", function () {
        this.value = this.value.replace(/[^0-9]/g, "");
        const maxLen = Number(this.getAttribute("maxlength") || 4);
        if (this.value.length >= maxLen && parts[idx + 1]) {
          parts[idx + 1].focus();
        }
      });
    });
  });

  // 기타 인원 텍스트 입력 클릭 시 '기타' 라디오 자동 선택
  document.querySelectorAll('input[name="visitorCountEtc"]').forEach(function (etcInput) {
    etcInput.addEventListener("focus", function () {
      const form = this.closest("form");
      if (!form) return;
      const etcRadio = form.querySelector('input[name="visitorCount"][value="기타"]');
      if (etcRadio) etcRadio.checked = true;
    });
  });

  // 메인 폼 및 서브페이지(/104) 폼 제출 바인딩
  const forms = document.querySelectorAll(".visit-reservation-form");
  forms.forEach(function (form) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      await submitVisitReservation(form);
    });
  });
}

async function submitVisitReservation(form) {
  const userName = (form.elements["userName"]?.value || "").trim();
  const p1 = (form.elements["phone1"]?.value || "").replace(/[^0-9]/g, "");
  const p2 = (form.elements["phone2"]?.value || "").replace(/[^0-9]/g, "");
  const p3 = (form.elements["phone3"]?.value || "").replace(/[^0-9]/g, "");
  const userPhone = `${p1}-${p2}-${p3}`;

  let visitorCount = form.elements["visitorCount"]?.value || "1명";
  const visitorCountEtc = (form.elements["visitorCountEtc"]?.value || "").trim();
  if (visitorCount === "기타") {
    visitorCount = visitorCountEtc ? `기타(${visitorCountEtc})` : "기타";
  }

  const visitDate = form.elements["visitDate"]?.value || "";
  const visitTime = form.elements["visitTime"]?.value || "시간 협의";
  const unitType = form.elements["unitType"]?.value || "84㎡A";
  const memo = (form.elements["memo"]?.value || "").trim();
  const privacyAgree = form.elements["privacyAgree"]?.checked;

  if (!userName) {
    alert("성함을 입력해 주세요.");
    form.elements["userName"]?.focus();
    return;
  }

  if (p1.length < 2 || p2.length < 3 || p3.length < 4) {
    alert("올바른 연락처를 입력해 주세요. (예: 010-1234-5678)");
    form.elements["phone2"]?.focus();
    return;
  }

  if (!visitDate) {
    alert("방문희망일을 선택해 주세요.");
    form.elements["visitDate"]?.focus();
    return;
  }

  if (!privacyAgree) {
    alert("개인정보 수집 및 이용에 동의해 주세요.");
    return;
  }

  const submitBtn = form.querySelector(".btn-imweb-submit");
  const originalText = submitBtn ? submitBtn.textContent : "무료 방문예약 & 사은품 신청하기";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "방문예약 접수 중...";
  }

  const record = {
    id: "VISIT_" + Date.now(),
    createdAt: new Date().toLocaleString("ko-KR"),
    name: userName,
    phone: userPhone,
    visitorCount: visitorCount,
    visitDate: visitDate,
    visitTime: visitTime,
    unitType: unitType,
    memo: memo || "없음"
  };

  // 로컬 백업 저장
  saveLocalReservation(record);

  try {
    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userName: userName,
        userPhone: userPhone,
        visitorCount: visitorCount,
        visitDate: visitDate,
        visitTime: visitTime,
        housingType: unitType,
        userMessage: memo
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(function () { return {}; });
      throw new Error(errData.error || "방문예약 접수 중 오류가 발생했습니다.");
    }

    // 네이버 검색광고 전환추적 (방문예약 완료 시 lead 전환 전송)
    trackNaverConversion();

    // 완료 모달 표시
    showReservationSuccessModal(record);
    form.reset();
    // 기본 날짜 및 앞자리 010 복원
    if (form.elements["phone1"]) form.elements["phone1"].value = "010";
    if (form.elements["visitDate"]) form.elements["visitDate"].value = visitDate;
  } catch (err) {
    console.error("Reservation Error:", err);
    alert(err.message || "방문예약 접수 중 일시적인 오류가 발생했습니다. 대표번호(1866-4660)로 문의해 주세요.");
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  }
}

function trackNaverConversion() {
  try {
    const naverWcsId = window.SITE_CONFIG && window.SITE_CONFIG.analytics && window.SITE_CONFIG.analytics.naverWcsId;
    if (!naverWcsId || typeof window.wcs === "undefined") return;
    if (!window.wcs_add) window.wcs_add = {};
    window.wcs_add["wa"] = naverWcsId;
    window.wcs.trans({ type: "lead" });
  } catch (e) {
    console.warn("Naver conversion tracking skipped:", e);
  }
}

function showReservationSuccessModal(record) {
  const modal = document.getElementById("successModal");
  const summary = document.getElementById("successSummary");
  if (summary) {
    summary.innerHTML = `
      <div><strong>예약자 성함</strong> : ${escapeHtml(record.name)}</div>
      <div><strong>연락처</strong> : ${escapeHtml(record.phone)}</div>
      <div><strong>예약인원</strong> : ${escapeHtml(record.visitorCount)}</div>
      <div><strong>방문예약 일시</strong> : ${escapeHtml(record.visitDate)} ${escapeHtml(record.visitTime)}</div>
      <div><strong>관심타입</strong> : ${escapeHtml(record.unitType)}</div>
      <div><strong>메모/차량번호</strong> : ${escapeHtml(record.memo)}</div>
    `;
  }
  if (modal) modal.classList.add("active");
}

function saveLocalReservation(record) {
  try {
    const key = (window.SITE_CONFIG && SITE_CONFIG.admin.storageKey) || "munsuro_vista_visit_reservations_v2";
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    list.unshift(record);
    localStorage.setItem(key, JSON.stringify(list));
  } catch (e) {
    // ignore storage errors
  }
}

/* =========================================================
   6. MODALS & LIGHTBOX
   ========================================================= */
function initModalsAndLightbox() {
  const successModal = document.getElementById("successModal");
  const btnCloseSuccess = document.getElementById("btnCloseSuccess");
  const btnCloseSuccessIcon = document.getElementById("btnCloseSuccessIcon");

  function closeSuccess() {
    if (successModal) successModal.classList.remove("active");
  }
  if (btnCloseSuccess) btnCloseSuccess.addEventListener("click", closeSuccess);
  if (btnCloseSuccessIcon) btnCloseSuccessIcon.addEventListener("click", closeSuccess);

  const lightbox = document.getElementById("lightboxModal");
  const btnCloseLightbox = document.getElementById("btnLightboxClose");
  if (btnCloseLightbox && lightbox) {
    btnCloseLightbox.addEventListener("click", function () {
      lightbox.classList.remove("active");
    });
  }
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target.id === "lightboxViewport") {
        lightbox.classList.remove("active");
      }
    });
  }
}

function openLightbox(imgSrc) {
  const lightbox = document.getElementById("lightboxModal");
  const img = document.getElementById("lightboxImg");
  if (img && lightbox) {
    img.src = imgSrc;
    lightbox.classList.add("active");
  }
}

/* =========================================================
   7. ADMIN DASHBOARD (분양팀 방문예약 DB 조회 및 CSV 다운로드)
   ========================================================= */
let currentAdminPassword = "";

function initAdminDashboard() {
  const adminModal = document.getElementById("adminModal");
  const btnOpenAdmin = document.getElementById("btnOpenAdminModal");
  const btnCloseAdmin = document.getElementById("btnCloseAdmin");
  const btnAdminLogin = document.getElementById("btnAdminLogin");
  const passInput = document.getElementById("adminPasswordInput");
  const btnExportCsv = document.getElementById("btnExportCsv");

  if (btnOpenAdmin && adminModal) {
    btnOpenAdmin.addEventListener("click", function () {
      adminModal.classList.add("active");
    });
  }
  if (btnCloseAdmin && adminModal) {
    btnCloseAdmin.addEventListener("click", function () {
      adminModal.classList.remove("active");
    });
  }

  // 단축키 Ctrl + Shift + A
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
      e.preventDefault();
      if (adminModal) adminModal.classList.add("active");
    }
  });

  if (btnAdminLogin) {
    btnAdminLogin.addEventListener("click", async function () {
      const pwd = (passInput?.value || "").trim();
      if (!pwd) {
        alert("비밀번호를 입력해 주세요.");
        return;
      }
      currentAdminPassword = pwd;
      await loadAdminCustomers();
    });
  }

  if (btnExportCsv) {
    btnExportCsv.addEventListener("click", function () {
      if (!currentAdminPassword) return;
      window.location.href = `/api/customers?export=csv&password=${encodeURIComponent(currentAdminPassword)}`;
    });
  }
}

async function loadAdminCustomers() {
  try {
    const res = await fetch("/api/customers", {
      headers: { "x-admin-password": currentAdminPassword }
    });
    if (!res.ok) {
      alert("관리자 비밀번호가 일치하지 않거나 조회에 실패했습니다.");
      return;
    }
    const data = await res.json();
    document.getElementById("adminAuthArea").style.display = "none";
    document.getElementById("adminDashboardArea").style.display = "block";
    document.getElementById("adminCustomerCount").textContent = data.count || 0;

    const tbody = document.getElementById("adminCustomerTableBody");
    tbody.innerHTML = "";

    (data.customers || []).forEach(function (c) {
      const tr = document.createElement("tr");
      const dateStr = c.created_at ? new Date(c.created_at).toLocaleString("ko-KR") : "-";
      tr.innerHTML = `
        <td>${escapeHtml(dateStr)}</td>
        <td><strong>${escapeHtml(c.name)}</strong></td>
        <td><a href="tel:${escapeHtml(c.phone)}" style="color:#c30028; font-weight:700;">${escapeHtml(c.phone)}</a></td>
        <td>${escapeHtml(c.visitorCount || "-")}</td>
        <td>${escapeHtml(c.visitDateTime || "-")}</td>
        <td>${escapeHtml(c.housingType || "-")}</td>
        <td>${escapeHtml(c.message || "-")}</td>
        <td><button type="button" class="btn-del-row" data-id="${escapeHtml(c.id)}" style="padding:4px 8px; cursor:pointer;">삭제</button></td>
      `;
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll(".btn-del-row").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        const id = this.getAttribute("data-id");
        if (!confirm("해당 방문예약 내역을 삭제하시겠습니까?")) return;
        await fetch(`/api/customers?id=${encodeURIComponent(id)}`, {
          method: "DELETE",
          headers: { "x-admin-password": currentAdminPassword }
        });
        await loadAdminCustomers();
      });
    });
  } catch (err) {
    console.error(err);
    alert("데이터를 불러오는 중 오류가 발생했습니다.");
  }
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* =========================================================
   8. SHARE & BOOKMARK (모바일 카톡/문자 공유 + PC 주소 복사·즐겨찾기 안내)
   ========================================================= */
let siteToastTimer = null;

async function handleShareOrBookmark(mode) {
  const url = "https://munsuro-vista-park.co.kr/";
  const title = "문수로 비스타 더파크 분양안내 · 방문예약";
  const text = "계약금 500만원 · 중도금 60% 무이자! 문수로 비스타 더파크 선착순 동호지정 및 견본주택 방문예약 (대표번호 1866-4660)";

  if (mode !== "copy" && navigator.share) {
    try {
      await navigator.share({ title: title, text: text, url: url });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }

  await copyUrlToClipboard(url);
  const ua = navigator.userAgent || "";
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const isMac = /Mac/i.test(navigator.platform || ua) && !isMobile;

  if (isMobile) {
    showSiteToast("주소가 복사되었습니다! 카카오톡(나와의 채팅)에 붙여넣어 저장해 두세요.");
  } else if (isMac) {
    showSiteToast("주소가 복사되었습니다! Cmd + D 를 누르시면 즐겨찾기에 저장됩니다.");
  } else {
    showSiteToast("주소가 복사되었습니다! Ctrl + D 를 누르시면 즐겨찾기에 저장됩니다.");
  }
}

async function copyUrlToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {
    // fallback below
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
  } catch (e) {
    // ignore
  }
  document.body.removeChild(textarea);
  return true;
}

function showSiteToast(message) {
  const toast = document.getElementById("siteToast");
  if (!toast) {
    alert(message);
    return;
  }
  toast.textContent = message;
  toast.classList.add("show");
  if (siteToastTimer) clearTimeout(siteToastTimer);
  siteToastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 3600);
}
