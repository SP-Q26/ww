/**
 * WWJ — per-guide title + meta from git catalog (article shell uses generic WeWeb meta).
 * @deploy-sync 2026-11-06
 */
(function () {
  var SITE = 'https://www.whisperingwoodsweddings.com';
  var DEFAULT_IMAGE = '/images/og-share-home.jpg';

  function slugFromPath() {
    var m = (location.pathname || '').match(/^\/p\/([^/]+)\/?$/);
    return m ? decodeURIComponent(m[1]) : '';
  }

  function findPost(posts, slug) {
    if (!slug || !Array.isArray(posts)) return null;
    for (var i = 0; i < posts.length; i++) {
      if (posts[i] && posts[i].slug === slug) return posts[i];
    }
    return null;
  }

  function setMeta(attr, key, value) {
    if (!value) return;
    var sel =
      attr === 'name'
        ? 'meta[name="' + key + '"]'
        : 'meta[property="' + key + '"]';
    var el = document.querySelector(sel);
    if (!el) {
      el = document.createElement('meta');
      if (attr === 'name') el.setAttribute('name', key);
      else el.setAttribute('property', key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  }

  function absImage(url) {
    if (!url) return SITE + DEFAULT_IMAGE;
    if (url.indexOf('http') === 0) return url;
    return SITE + (url.charAt(0) === '/' ? url : '/' + url);
  }

  function keywordsFor(post) {
    var parts = [
      'whispering woods journal',
      'harvard il wedding',
      'private estate illinois',
      'lake geneva weddings',
    ];
    if (post.pillar) parts.push(post.pillar);
    if (post.tags && post.tags.length) parts = parts.concat(post.tags);
    if (post.slug) parts.push(post.slug.replace(/-/g, ' '));
    return parts.join(', ');
  }

  function applyPost(post) {
    if (!post) return;
    var headline = post.title || post.listTitle || 'Whispering Woods Journal';
    var title = headline + ' · Whispering Woods Journal';
    var desc = (post.dek || post.hook || '').trim();
    if (desc.length > 160) desc = desc.slice(0, 157) + '…';
    var canon = SITE + '/p/' + encodeURIComponent(post.slug || slugFromPath());
    var imgAlt = headline + ' — Whispering Woods Journal, Harvard IL';
    document.title = title;
    setMeta('name', 'description', desc);
    setMeta('name', 'keywords', keywordsFor(post));
    setMeta('property', 'og:title', headline);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:type', 'article');
    setMeta('property', 'og:url', canon);
    setMeta('property', 'og:site_name', 'Whispering Woods Journal');
    setMeta('name', 'twitter:title', headline);
    setMeta('name', 'twitter:description', desc);
    setMeta('name', 'twitter:card', 'summary_large_image');
    var img = absImage(post.image || post.hero_image);
    setMeta('property', 'og:image', img);
    setMeta('property', 'og:image:secure_url', img);
    setMeta('property', 'og:image:alt', imgAlt);
    setMeta('name', 'twitter:image', img);
    var canonEl = document.getElementById('wwj-canonical');
    if (canonEl) canonEl.setAttribute('href', canon);
  }

  function run() {
    var slug = slugFromPath();
    if (!slug) return;
    var cached = window.__wwjPostsCatalogPosts;
    var post = findPost(cached, slug);
    if (post) {
      applyPost(post);
      return;
    }
    fetch('/wwj-posts.json', { credentials: 'same-origin' })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (body) {
        var posts = Array.isArray(body) ? body : body && body.posts;
        if (posts && posts.length) window.__wwjPostsCatalogPosts = posts;
        applyPost(findPost(posts, slug));
      })
      .catch(function () {});
  }

  window.addEventListener('wwj-spa-nav', run);
  window.addEventListener('wwj-posts-hydrated', run);
  window.addEventListener('popstate', run);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
