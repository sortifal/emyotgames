/*
 * Colour theme. Loaded in <head> without defer so the saved theme is on
 * <html> before first paint. "auto" means no data-theme at all, which lets
 * the prefers-color-scheme rule in srt-bw/tokens.css decide.
 */
;(function () {
  'use strict'

  var KEY = 'emyot-theme'
  var ORDER = ['auto', 'dark', 'light']
  var root = document.documentElement

  function read() {
    try {
      var saved = localStorage.getItem(KEY)
      return ORDER.indexOf(saved) >= 0 ? saved : 'auto'
    } catch (e) {
      return 'auto'
    }
  }

  function apply(value) {
    if (value === 'auto') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', value)
  }

  var current = read()
  apply(current)

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('theme-toggle')
    if (!button) return

    function label() {
      button.textContent = current
      button.setAttribute('aria-label', 'Colour theme: ' + current + '. Change')
    }

    button.addEventListener('click', function () {
      current = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]
      apply(current)
      try {
        if (current === 'auto') localStorage.removeItem(KEY)
        else localStorage.setItem(KEY, current)
      } catch (e) {}
      label()
    })

    label()
  })
})()
