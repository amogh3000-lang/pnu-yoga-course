/* ============================================================
   부산대학교 미래시민교육원 - 8지 요가와 명상 랜딩페이지
   기능: 부드러운 스크롤 이동 / 모바일 메뉴 토글 / 위로가기 / 신청 처리
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 공통: 특정 섹션으로 부드럽게 스크롤 ---------- */
  function scrollToSection(selector) {
    var target = document.querySelector(selector);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- 1) 네비게이션 메뉴 클릭 시 해당 섹션으로 이동 ----------
     (헤더의 a[href^="#"] 링크 처리 + 모바일 메뉴 자동 닫기) */
  var navLinks = document.querySelectorAll('.primary-nav a[href^="#"]');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id && id.length > 1) {
        e.preventDefault();
        scrollToSection(id);
        closeMenu();
      }
    });
  });

  /* ---------- 2) & 3) data-scroll 버튼 처리 ----------
     "커리큘럼 보기" → #curriculum,  "수강신청 바로가기" → #apply 등 */
  var scrollButtons = document.querySelectorAll('[data-scroll]');
  scrollButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      scrollToSection(btn.getAttribute('data-scroll'));
    });
  });

  /* ---------- 모바일 햄버거 메뉴 토글 ---------- */
  var navToggle = document.getElementById('navToggle');
  var primaryNav = document.getElementById('primaryNav');

  function openMenu() {
    primaryNav.classList.add('open');
    navToggle.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', '메뉴 닫기');
  }
  function closeMenu() {
    primaryNav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '메뉴 열기');
  }
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      if (primaryNav.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  /* 화면을 넓히면(태블릿/PC) 모바일 메뉴 상태 초기화 */
  window.addEventListener('resize', function () {
    if (window.innerWidth > 720) closeMenu();
  });

  /* ---------- 위로 가기 버튼 ---------- */
  var toTop = document.getElementById('toTop');
  if (toTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) {
        toTop.classList.add('show');
      } else {
        toTop.classList.remove('show');
      }
    });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 4) 수강신청 버튼 처리 ----------
     실제 신청 페이지가 준비되면 아래 APPLY_URL 값에 링크를 넣어주세요. */
  // ▼▼▼ 여기에 실제 부산대학교 미래시민교육원 신청 링크 입력 ▼▼▼
  var APPLY_URL = ''; // 예: 'https://www.pusan.ac.kr/...'
  // ▲▲▲ 여기에 실제 부산대학교 미래시민교육원 신청 링크 입력 ▲▲▲

  var applyBtn = document.getElementById('applyBtn');
  if (applyBtn) {
    applyBtn.addEventListener('click', function () {
      if (APPLY_URL) {
        // 링크가 입력되어 있으면 새 탭에서 신청 페이지 열기
        window.open(APPLY_URL, '_blank', 'noopener');
      } else {
        // 아직 링크가 없을 때 안내
        alert('수강신청 페이지는 신청 기간(2026.06.15~06.26)에 오픈됩니다.\n부산대학교 미래시민교육원 홈페이지에서 신청해 주세요.');
      }
    });
  }

});
