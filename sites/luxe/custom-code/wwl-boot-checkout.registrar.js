/**
 * Git SSOT · wwlBookingSubmitCheckout + wwlWaitlistSubmit (paste source for hero boot custom-js).
 * Session: 2027-May · Terms: 2026-09-18 · Origin: whisperingwoodsluxe.com
 * @sync WeWeb workflow 8dbbd8ba-c8e9-420c-9c66-fb9b7aa4ff34 · action boot_wwl_checkout
 */
if (typeof wwlBookingSubmitCheckout === 'function' && typeof wwlWaitlistSubmit === 'function') {
  return true;
}
(function (g) {
  'use strict';
  var XB = 'https://xfog-zdyr-rbyx.n7e.xano.io/api:E6ai6f3e/wwl/book';
  var XW = 'https://xfog-zdyr-rbyx.n7e.xano.io/api:E6ai6f3e/wwl/waitlist';
  var TV = '2026-09-18';
  var SC = '2027-May';
  var VT = 'cf11c98d-0535-4846-b38f-cde7c2a851b1';
  var VM = '32e6b365-61d8-41ff-af58-18df2c8ce265';
  var VP = '8fdafead-7500-4044-a402-6886d5ea1bc5';
  var VC = '5905a400-d00d-42b5-b67f-fc9068786402';
  var VBS = '5998463a-9be2-4fd0-be63-75a4c5af9377';
  var VWS = '9ad80e71-718d-430e-840f-c04ffc133ec1';
  var ET = 'd42c5d99-90c6-439c-9212-b3649668b217-value';
  var EM = 'a28dd2bd-1565-4a39-a6f7-cc9a1290baf6-value';
  var ES = '4e9f619f-fa9f-43e1-b529-7ca8a8ffa09f-value';
  var EP = '3bfc609d-5c0e-4310-ade7-a0d6c5d454c1-value';
  var EE = '2c1c865e-16c3-4073-bf84-216f2a008701-value';
  var ESE = '7b7343ee-3e82-4a27-9f27-ec65af9b7878-value';
  var EPH = '1abe95d2-95d2-49cd-8b81-f73bebcbe1ba-value';
  var EWE = 'd1f8d1ca-0690-40a0-b6f4-a19f321f3cca-value';
  var VSD = '7fb28a05-2621-4a06-ab13-8dc2898764b0';

  function t(v) {
    return String(v == null ? '' : v).trim();
  }
  function u(id, v) {
    try {
      if (typeof variables !== 'undefined' && id) variables[id] = v;
    } catch (e) {}
    try {
      if (g.wwLib && g.wwLib.wwVariable && id) g.wwLib.wwVariable.updateValue(id, v);
    } catch (e2) {}
  }
  function cv(c) {
    return (c && c.component && c.component.variables) || {};
  }
  function lo(ev, c) {
    var tos = !!(ev && ev.acceptTerms) || !!c[VT] || !!c[ET];
    var mod = !!(ev && ev.acceptModelRelease) || !!c[VM] || !!c[EM];
    return tos && mod;
  }
  function pu(d) {
    if (!d || typeof d !== 'object') return '';
    if (d.checkout_url) return t(d.checkout_url);
    if (d.checkoutUrl) return t(d.checkoutUrl);
    if (d.url) return t(d.url);
    return '';
  }
  function or() {
    try {
      if (g.location && g.location.origin) return String(g.location.origin).replace(/\/$/, '');
    } catch (e) {}
    return 'https://whisperingwoodsluxe.com';
  }
  function pickDate(ev, c) {
    var fromEv = t(ev && ev.preferredWeek);
    if (fromEv) return fromEv;
    try {
      if (typeof variables !== 'undefined' && variables[VSD]) return t(variables[VSD]);
    } catch (e) {}
    return '2027-05-15';
  }

  async function wwlBookingSubmitCheckout(ev, ctx) {
    var c = cv(ctx);
    if (!lo(ev, c)) return { ok: false, reason: 'legal_required' };
    u(VBS, false);
    var pay = c[VP];
    var body = {
      session_code: SC,
      parent_name: t((ev && ev.parentName) || c[EP]) || 'Parent / Guardian',
      parent_email: t((ev && ev.momEmail) || c[EE]),
      parent_phone: t((ev && ev.phone) || c[EPH]),
      senior_name: t((ev && ev.seniorName) || c[ES]),
      senior_email: t((ev && ev.seniorEmail) || c[ESE]),
      estate_payment_type: pay === 'full' ? 'full' : 'deposit',
      includes_chalet: !!c[VC],
      terms_version: TV,
      success_url: or() + '/booked?session_id={CHECKOUT_SESSION_ID}',
      cancel_url: or() + '/booked?cancelled=1',
      estate_date: pickDate(ev, c),
      experience_week: pickDate(ev, c),
    };
    if (!body.parent_email || !body.senior_name || !body.parent_phone) {
      u(VBS, true);
      return { ok: false, reason: 'form_incomplete' };
    }
    var res,
      data = {};
    try {
      res = await fetch(XB, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });
      try {
        data = await res.json();
      } catch (e) {
        data = {};
      }
    } catch (e) {
      u(VBS, true);
      return { ok: false, reason: 'network' };
    }
    var url = pu(data);
    if (!res.ok || !url) {
      u(VBS, true);
      return { ok: false, status: res.status, message: (data && (data.message || data.error)) || 'checkout_failed' };
    }
    try {
      if (typeof g.wwlMetaInitiateCheckout === 'function')
        g.wwlMetaInitiateCheckout({ value: pay === 'full' ? 1420 : 710, currency: 'USD', content_name: 'Estate Portrait Weekend' });
    } catch (e) {}
    g.location.assign(url);
    return { ok: true, session_id: data.session_id };
  }

  async function wwlWaitlistSubmit(ev, ctx) {
    var c = cv(ctx);
    var email = t(
      (ev && ev.waitlistEmail) || c[EWE] || (typeof variables !== 'undefined' ? variables[EWE] : ''),
    );
    if (!email) return { ok: false, reason: 'email_required' };
    var eps = [or() + '/api/wwluxe/waitlist', XW];
    for (var i = 0; i < eps.length; i++) {
      try {
        var res = await fetch(eps[i], {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email: email, session_code: SC, source: 'weweb_modal' }),
        });
        var data = {};
        try {
          data = await res.json();
        } catch (e) {
          data = {};
        }
        if (res.ok && (data.ok === true || data.success === true || data.id)) {
          u(VWS, true);
          return { ok: true };
        }
      } catch (e) {}
    }
    u(VWS, false);
    return { ok: false, reason: 'waitlist_failed' };
  }

  g.wwlBookingSubmitCheckout = wwlBookingSubmitCheckout;
  g.wwlWaitlistSubmit = wwlWaitlistSubmit;
})(typeof window !== 'undefined' ? window : globalThis);
return true;