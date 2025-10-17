// تأكد إن DOM جاهز — لكن لأن السكربت في آخر الـbody غالباً مش لازم، بس نحط guard
(function () {
  // selectors
  const sentNav = document.querySelector('.sent_nav');
  const ulNav = document.querySelector('.ulNav');
  const nanEnd = document.querySelector('.nanEnd');

  // safety: لو مش موجودين ما نعمل حاجة
  if (!sentNav) {
    console.warn('sent_nav not found');
    return;
  }

  sentNav.addEventListener('click', function () {
    // toggle center links
    if (ulNav) ulNav.classList.toggle('blocx');
    // toggle right links
    if (nanEnd) nanEnd.querySelector('ul') ? nanEnd.querySelector('ul').classList.toggle('blocx') : nanEnd.classList.toggle('blocx');
  });
})();
