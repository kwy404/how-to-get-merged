/* Behavior of the site. Voodoo.js runs the widgets, the page is complete without any of this. */
(function () {
  'use strict'
  var V = window.V
  var doc = document
  var root = doc.documentElement
  var data = JSON.parse(doc.getElementById('hm-data').textContent)
  var $ = function (s, el) { return (el || doc).querySelector(s) }
  var $$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)) }
  var save = function (k, v) { try { localStorage.setItem(k, v) } catch (e) {} }
  var load = function (k) { try { return localStorage.getItem(k) } catch (e) { return null } }
  var put = function (text, map) { return text.replace(/\{(\w+)\}/g, function (m, k) { return map[k] }) }

  function paint(dark) {
    var scheme = dark ? 'dark' : 'only light'
    root.classList.toggle('dark', dark)
    root.classList.toggle('light', !dark)
    root.setAttribute('data-theme', dark ? 'dark' : 'light')
    root.style.colorScheme = scheme
    $('meta[name=color-scheme]').content = scheme
    $('meta[name=theme-color]').content = dark ? '#050507' : '#fbfbfd'
  }

  function theme() {
    return {
      dark: root.classList.contains('dark'),
      init: function () {
        var self = this
        var mq = matchMedia('(prefers-color-scheme: dark)')
        if (mq.addEventListener) mq.addEventListener('change', function (e) {
          if (load('hm:theme')) return
          self.dark = e.matches
          paint(e.matches)
        })
      },
      flip: function () {
        this.dark = !this.dark
        save('hm:theme', this.dark ? 'dark' : 'light')
        paint(this.dark)
      }
    }
  }

  // Motion is always on. A weak device (see head.html), a low frame rate or the button in the footer stops it.
  // Pictures have a still copy, because a page cannot pause the animation inside an image.
  function still(on) {
    root.classList.toggle('still', on)
    $$('.hm-art').forEach(function (img) {
      var src = img.getAttribute('src')
      var next = on ? src.replace('/art/', '/still/') : src.replace('/still/', '/art/')
      if (src !== next) img.src = next
    })
  }
  function motion() {
    return {
      flip: function () {
        var on = !root.classList.contains('still')
        save('hm:motion', on ? 'off' : 'on')
        still(on)
      }
    }
  }
  // Two windows of one second after load, so a busy start or a background tab does not count as a weak device.
  function measure(left) {
    var n = 0
    var t0 = 0
    var hidden = doc.hidden
    function probe(t) {
      if (!t0) t0 = t
      if (doc.hidden) hidden = true
      n++
      if (t - t0 < 1000) return requestAnimationFrame(probe)
      if (hidden) return measure(left)
      if (n >= 25) return
      if (left) return measure(left - 1)
      still(true)
    }
    requestAnimationFrame(probe)
  }
  if (root.classList.contains('still')) still(true)
  else if (!load('hm:motion')) addEventListener('load', function () { setTimeout(function () { measure(1) }, 1500) })

  function pop() {
    return {
      shut: function (el, focus) {
        var box = el.closest('details')
        if (!box || !box.open) return
        box.open = false
        if (focus) $('summary', box).focus()
      }
    }
  }

  function side() { return { open: false } }

  // Lower case and without accents, so "revisao" finds "revisão".
  function fold(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') }

  var index = null
  function fetchIndex() {
    if (!index) index = fetch(data.search).then(function (r) { return r.json() }).then(function (all) {
      return all.map(function (e) { return { e: e, t: fold(e.t + ' ' + e.p), x: fold(e.x) } })
    })
    return index
  }
  function find(all, q) {
    var words = fold(q).split(/\s+/).filter(Boolean)
    return all.map(function (d) {
      var score = 0
      for (var i = 0; i < words.length; i++) {
        var inTitle = d.t.indexOf(words[i])
        var inText = d.x.indexOf(words[i])
        if (inTitle < 0 && inText < 0) return null
        score += inTitle >= 0 ? (inTitle === 0 ? 12 : 8) : 0
        score += inText >= 0 ? 2 : 0
      }
      return { d: d, score: score }
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score }).slice(0, 12).map(function (r) {
      var at = Math.max(0, r.d.x.indexOf(words[0]) - 40)
      var cut = r.d.e.x.slice(at, at + 160)
      return { u: r.d.e.u, t: r.d.e.t, p: r.d.e.p, s: at ? cut.replace(/^\S*\s/, '') : cut }
    })
  }

  function search() {
    return {
      open: false, q: '', results: [],
      init: function () {
        var self = this
        doc.addEventListener('keydown', function (e) {
          var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName || '') || e.target.isContentEditable
          if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey)) {
            e.preventDefault()
            self.show()
          }
        })
      },
      show: function () {
        var box = $('#hm-search')
        if (!box.open) box.showModal()
        this.open = true
        fetchIndex()
        $('#hm-q').focus()
      },
      hide: function () { $('#hm-search').close() },
      backdrop: function (e) { if (e.target === $('#hm-search')) this.hide() },
      run: function () {
        var self = this
        var q = $('#hm-q').value.trim()
        if (!q) { self.results = []; return }
        fetchIndex().then(function (all) { if ($('#hm-q').value.trim() === q) self.results = find(all, q) })
      },
      key: function (e) {
        var list = $$('.hm-result')
        if (!list.length) return
        var i = list.indexOf(doc.activeElement)
        if (e.key === 'ArrowDown') { e.preventDefault(); (list[i + 1] || list[0]).focus() }
        else if (e.key === 'ArrowUp') { e.preventDefault(); (i > 0 ? list[i - 1] : $('#hm-q')).focus() }
        else if (e.key === 'Enter' && doc.activeElement === $('#hm-q')) { e.preventDefault(); list[0].click() }
      }
    }
  }

  function cases() {
    var items = $$('.hm-cards li').map(function (li) { return [li.getAttribute('data-type'), li.getAttribute('data-project')] })
    return {
      type: 'all', project: '',
      on: function (t, p) { return (this.type === 'all' || this.type === t) && (!this.project || this.project === p) },
      pick: function (p) { this.project = p },
      count: function () {
        var self = this
        return items.filter(function (i) { return self.on(i[0], i[1]) }).length
      },
      label: function () { return put(data.shown, { n: this.count() }) }
    }
  }

  var ICON = {
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    check: '<path d="M5 13l4 4L19 7"/>'
  }
  function icon(n) { return '<svg class="hm-i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">' + ICON[n] + '</svg>' }

  function copyButtons(article) {
    $$('pre', article).forEach(function (pre) {
      var box = doc.createElement('div')
      box.className = 'hm-code'
      pre.parentNode.insertBefore(box, pre)
      box.appendChild(pre)
      pre.tabIndex = 0
      var b = doc.createElement('button')
      b.type = 'button'
      b.className = 'hm-copy'
      b.setAttribute('aria-label', data.copy)
      b.innerHTML = icon('copy')
      box.appendChild(b)
      b.addEventListener('click', function () {
        Promise.resolve(V.clipboard.copy(pre.textContent.replace(/\n$/, ''))).then(function (ok) {
          if (ok === false) return
          b.classList.add('is-ok')
          b.innerHTML = icon('check')
          b.setAttribute('aria-label', data.copied)
          setTimeout(function () {
            b.classList.remove('is-ok')
            b.innerHTML = icon('copy')
            b.setAttribute('aria-label', data.copy)
          }, 1800)
        })
      })
    })
  }

  // The same list in every language, so progress follows the reader when they switch.
  function checklist(article) {
    var boxes = $$('.task-list-item input[type=checkbox]', article)
    if (!boxes.length) return
    var key = 'hm:done:' + article.getAttribute('data-key')
    var saved = (load(key) || '').split(',')
    var state = V.reactive({ done: boxes.map(function (b, i) { return saved.indexOf(String(i)) >= 0 }) })
    var bar = doc.createElement('div')
    bar.className = 'hm-tally'
    bar.innerHTML = '<span role="status"></span><i></i><button type="button"></button>'
    var first = $('.task-list-item', article).parentNode
    first.parentNode.insertBefore(bar, $('h2', article) || first)
    var reset = $('button', bar)
    reset.textContent = data.reset
    reset.addEventListener('click', function () { state.done = boxes.map(function () { return false }) })
    boxes.forEach(function (b, i) {
      var li = b.closest('li')
      var label = doc.createElement('label')
      var text = doc.createElement('span')
      b.disabled = false
      b.removeAttribute('disabled')
      b.remove()
      while (li.firstChild) text.appendChild(li.firstChild)
      label.appendChild(b)
      label.appendChild(text)
      li.appendChild(label)
      b.addEventListener('change', function () { state.done[i] = b.checked })
    })
    V.effect(function () {
      var n = 0
      var on = []
      state.done.forEach(function (d, i) {
        boxes[i].checked = d
        boxes[i].closest('li').classList.toggle('is-done', d)
        if (d) { n++; on.push(i) }
      })
      bar.firstChild.textContent = put(data.progress, { n: n, t: boxes.length })
      bar.style.setProperty('--p', String(n / boxes.length))
      save(key, on.join(','))
    })
  }

  function outline(article) {
    var heads = $$('h2', article)
    heads.forEach(function (h, i) { if (!h.id) h.id = 's' + (i + 1) })
    // Search results point to #s1, #s2: the number of the section.
    function jump() {
      var m = /^#s(\d+)$/.exec(location.hash)
      var h = m && heads[m[1] - 1]
      if (h) h.scrollIntoView()
    }
    addEventListener('hashchange', jump)
    jump()
    var box = $('.hm-toc')
    if (!box || heads.length < 2) return
    var links = heads.map(function (h) {
      var li = doc.createElement('li')
      var a = doc.createElement('a')
      a.href = '#' + h.id
      a.textContent = h.textContent
      li.appendChild(a)
      $('ul', box).appendChild(li)
      return a
    })
    box.hidden = false
    if (!('IntersectionObserver' in window)) return
    var watch = new IntersectionObserver(function (seen) {
      seen.forEach(function (s) {
        if (s.isIntersecting) links.forEach(function (a, i) { a.classList.toggle('is-here', heads[i] === s.target) })
      })
    }, { rootMargin: '-80px 0px -65% 0px' })
    heads.forEach(function (h) { watch.observe(h) })
  }

  function progress(article) {
    var bar = $('.hm-progress i')
    if (!bar) return
    var busy = false
    function draw() {
      busy = false
      var r = article.getBoundingClientRect()
      var room = r.height - innerHeight + 120
      var p = room > 0 ? Math.min(1, Math.max(0, (80 - r.top) / room)) : 1
      bar.style.transform = 'scaleX(' + p.toFixed(4) + ')'
    }
    function ask() { if (!busy) { busy = true; requestAnimationFrame(draw) } }
    addEventListener('scroll', ask, { passive: true })
    addEventListener('resize', ask)
    draw()
  }

  if (V) {
    V.data({ theme: theme, motion: motion, pop: pop, side: side, search: search, cases: cases })
    V.start(doc.body)
  }
  var article = $('.hm-prose')
  if (article) {
    if (V) { copyButtons(article); checklist(article) }
    outline(article)
    progress(article)
  }
})()
