/* Ninja Forms listener by MD Niamul - mdniamul.com */
(function () {
  if (window.__mdnNinjaFormsListener) return; // stop a second copy of the tag from binding twice
  window.__mdnNinjaFormsListener = true;
  window.dataLayer = window.dataLayer || [];

  var lastKey = '', lastTime = 0;

  function hasErrors(r) {
    var e = r && r.errors;
    if (!e) return false;
    if (Object.prototype.toString.call(e) === '[object Array]') return e.length > 0;
    return typeof e === 'object' ? Object.keys(e).length > 0 : !!e;
  }

  function onResponse(evt, payload) {
    try {
      var response = payload && payload.response;
      if (!response || hasErrors(response)) return; // only real, accepted entries
      var data = response.data || {};
      var formId = String(data.form_id || payload.id || '');
      var formName = (data.settings && data.settings.title) || '';
      var subId = (data.actions && data.actions.save && data.actions.save.sub_id) || '';

      var key = formId + '|' + subId;
      var now = Date.now();
      if (key === lastKey && now - lastTime < 2000) return; // same entry reported twice
      lastKey = key; lastTime = now;

      window.dataLayer.push({
        event: 'ninja_form_submit',
        form_id: formId,
        form_name: formName,
        page_path: window.location.pathname
      });
    } catch (err) {}
  }

  var tries = 0;
  (function bind() {
    var $ = window.jQuery;
    if ($ && $.fn && $.fn.on) {
      $(document).on('nfFormSubmitResponse', onResponse);
      return;
    }
    if (++tries < 100) setTimeout(bind, 100); // wait up to 10 seconds for jQuery
  })();
})();
