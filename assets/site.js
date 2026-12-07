// Điền thông tin nhà phát triển từ site-config.js vào trang.
document.addEventListener("DOMContentLoaded", function () {
  var d = SITE.developer;
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function isTodo(v) { return typeof v === "string" && v.charAt(0) === "["; }
  function field(v) { return isTodo(v) ? '<span class="todo">' + esc(v) + "</span>" : esc(v); }

  document.querySelectorAll("[data-dev]").forEach(function (el) {
    var v = d[el.dataset.dev];
    if (!v) { var opt = el.closest("[data-optional]"); if (opt) opt.remove(); else el.textContent = ""; return; }
    el.innerHTML = field(v);
  });
  document.querySelectorAll("[data-dev-mailto]").forEach(function (el) {
    el.href = "mailto:" + (isTodo(d.email) ? "" : d.email) + (el.dataset.devMailto ? "?subject=" + encodeURIComponent(el.dataset.devMailto) : "");
    if (!el.textContent.trim()) el.innerHTML = field(d.email);
  });
  document.querySelectorAll("[data-dev-link]").forEach(function (el) {
    if (!d.website) { var opt = el.closest("[data-optional]"); if (opt) opt.remove(); else el.remove(); return; }
    el.href = isTodo(d.website) ? "#" : d.website;
    el.innerHTML = field(d.website.replace(/^https?:\/\//, ""));
  });
  document.querySelectorAll("[data-updated]").forEach(function (el) { el.textContent = SITE[el.dataset.updated]; });
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
});
