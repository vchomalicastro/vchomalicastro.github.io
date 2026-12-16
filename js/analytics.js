/* Basic opt-in Google Analytics: no third-party requests before consent. */
(() => {
  'use strict';
  const ID = 'G-2M211996CQ';
  const KEY = 'vc-analytics-consent-v1';
  const disableKey = 'ga-disable-' + ID;
  const notice = document.getElementById('analyticsNotice');
  const status = document.getElementById('analyticsStatus');
  const settings = document.querySelectorAll('[data-analytics-preferences]');
  let choice = null;
  let initialized = false;
  try { choice = localStorage.getItem(KEY); } catch (_) {}
  const advertisingDenied = {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'};
  const canonical = document.querySelector('link[rel="canonical"]');
  const pageLocation = canonical ? canonical.href : location.origin + location.pathname;
  let referrer = '';
  try { if (document.referrer) referrer = new URL(document.referrer).origin + '/'; } catch (_) {}
  function enableAnalytics() {
    window[disableKey] = false;
    if (!initialized) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
      window.gtag('consent','default',{...advertisingDenied,analytics_storage:'denied'});
      window.gtag('consent','update',{...advertisingDenied,analytics_storage:'granted'});
      window.gtag('js',new Date());
      const script = document.createElement('script');
      script.async = true;
      script.referrerPolicy = 'no-referrer';
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
      document.head.appendChild(script);
      initialized = true;
    } else {
      window.gtag('consent','update',{...advertisingDenied,analytics_storage:'granted'});
    }
    window.gtag('config',ID,{
      allow_google_signals:false,allow_ad_personalization_signals:false,
      page_location:pageLocation,page_referrer:referrer,
      cookie_expires:15552000,cookie_update:false,send_page_view:true
    });
  }
  function disableAnalytics() {
    window[disableKey] = true;
    // Remove Analytics cookies when the visitor withdraws consent.
    const cookies = document.cookie.split(';').map(c=>c.trim().split('=')[0])
      .filter(n=>n === '_ga' || n.startsWith('_ga_'));
    for (const name of cookies) {
      for (const domain of ['', '; domain=' + location.hostname, '; domain=.' + location.hostname]) {
        document.cookie = name + '=; Max-Age=0; path=/' + domain + '; SameSite=Lax; Secure';
      }
    }
  }
  function updateStatus() {
    if (status) status.textContent = choice === 'granted'
      ? 'Your current preference: analytics allowed.'
      : 'Your current preference: analytics off.';
  }
  function apply(next, persist = true) {
    if (next !== 'granted' && next !== 'denied') return;
    const changed = choice !== next;
    choice = next;
    if (persist) { try { localStorage.setItem(KEY, next); } catch (_) {} }
    if (choice === 'granted') { if (changed || !initialized) enableAnalytics(); }
    else disableAnalytics();
    if (notice) notice.hidden = true;
    updateStatus();
  }
  for (const button of document.querySelectorAll('[data-analytics-choice]')) {
    button.addEventListener('click', () => apply(button.dataset.analyticsChoice));
  }
  for (const button of settings) {
    button.hidden = false;
    button.addEventListener('click', () => {
      if (notice) {
        notice.hidden = false;
        notice.querySelector('button')?.focus();
      }
    });
  }
  window.addEventListener('storage', event => {
    if (event.key !== KEY) return;
    if (event.newValue === 'denied' || event.newValue === 'granted') apply(event.newValue,false);
    else { choice = null; disableAnalytics(); if (notice) notice.hidden = false; updateStatus(); }
  });
  if (choice === 'granted') enableAnalytics();
  else {
    disableAnalytics();
    if (choice !== 'denied' && notice) notice.hidden = false;
  }
  updateStatus();
})();
