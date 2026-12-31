// FMTED 사이트 방문 세기 (UV·PV). 브라우저마다 무작위 번호 하나만 쓰고 이름·이메일은 보내지 않아요.
(function () {
  if (location.hostname !== 'fluxus5775.github.io') return;
  if (navigator.webdriver || /bot|crawl|spider|preview|lighthouse/i.test(navigator.userAgent)) return;
  var d; try { d = localStorage.getItem('fmted_dev'); if (!d) { d = crypto.randomUUID(); localStorage.setItem('fmted_dev', d); } } catch (e) { d = crypto.randomUUID(); }
  var ref = null; try { var h = new URL(document.referrer).hostname.replace(/^www\./, ''); if (h && h !== location.hostname) ref = h.slice(0, 80); } catch (e) {}
  var page = location.pathname.replace(/^\/fmted-site\/?/, '').replace(/(index\.html)?\/?$/, '').slice(0, 40) || 'home';
  var mobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
  setTimeout(function () { // 언어 페이지로 바로 넘어가는 첫 화면은 두 번 세지 않게 조금 기다려요
    fetch('https://mnxhfoyuwbsvthyuqfae.supabase.co/rest/v1/fmted_site_events', { method: 'POST', keepalive: true,
      headers: { apikey: 'sb_publishable_fyE7ymvLeTwxxUrBXc6TLw_LKGNEIil', 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ device: d, page: page, ref: ref, platform: mobile ? 'mobile' : 'desktop', lang: (navigator.language || '').slice(0, 12) || null }) }).catch(function () {});
  }, 800);
})();
