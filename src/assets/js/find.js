/* JEMHelp site script: mobile menu and "Find on this page".
   Built by Claude on 2026-12-05 for the JEMHelp site redesign. */
(function () {
  // Mobile menu toggle
  var toggle = document.querySelector(".nav-toggle");
  var list = document.getElementById("nav-list");
  if (toggle && list) {
    toggle.addEventListener("click", function () {
      var open = list.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Find on this page: highlights every match in the page text and steps through them.
  var input = document.getElementById("find-input");
  var root = document.querySelector(".prose");
  if (!input || !root) return;
  var countEl = document.querySelector(".find-count");
  var hits = [], current = -1, timer = null;

  function clear() {
    root.querySelectorAll("mark.find-hit").forEach(function (m) {
      var parent = m.parentNode;
      parent.replaceChild(document.createTextNode(m.textContent), m);
      parent.normalize();
    });
    hits = []; current = -1;
  }

  function search(term) {
    clear();
    if (term.length < 2) { countEl.textContent = ""; return; }
    var lower = term.toLowerCase();
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        return n.nodeValue.toLowerCase().indexOf(lower) >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var text = node.nodeValue, low = text.toLowerCase(), pos = 0, idx;
      var frag = document.createDocumentFragment();
      while ((idx = low.indexOf(lower, pos)) >= 0) {
        frag.appendChild(document.createTextNode(text.slice(pos, idx)));
        var mark = document.createElement("mark");
        mark.className = "find-hit";
        mark.textContent = text.slice(idx, idx + term.length);
        frag.appendChild(mark);
        hits.push(mark);
        pos = idx + term.length;
      }
      frag.appendChild(document.createTextNode(text.slice(pos)));
      node.parentNode.replaceChild(frag, node);
    });
    if (hits.length) { go(0); } else { countEl.textContent = "No matches"; }
  }

  function go(i) {
    if (!hits.length) return;
    if (current >= 0) hits[current].classList.remove("current");
    current = (i + hits.length) % hits.length;
    var h = hits[current];
    h.classList.add("current");
    // open any collapsed section that holds the match
    var d = h.closest("details"); if (d) d.open = true;
    h.scrollIntoView({ block: "center", behavior: "smooth" });
    countEl.textContent = (current + 1) + " of " + hits.length;
  }

  input.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(function () { search(input.value.trim()); }, 200);
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); go(e.shiftKey ? current - 1 : current + 1); }
    if (e.key === "Escape") { input.value = ""; clear(); countEl.textContent = ""; }
  });
  document.querySelector(".find-next").addEventListener("click", function () { go(current + 1); });
  document.querySelector(".find-prev").addEventListener("click", function () { go(current - 1); });
})();
