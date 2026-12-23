(function () {
  var TEXT = {
    nl: { title: "Alles van Mark", all: "Alles", learn: "Leren", body: "Lijf", home: "Huis", play: "Ontspannen", other: "Nieuw" },
    en: { title: "Everything by Mark", all: "All", learn: "Learn", body: "Body", home: "Home", play: "Fun", other: "New" }
  };
  var GROUPS = ["learn", "body", "home", "play", "other"];
  var sites = window.SITES.slice();
  var filter = "all";
  var lang = load("lang");
  if (!TEXT[lang]) lang = /^nl/i.test(navigator.language) ? "nl" : "en";

  function load(key) { try { return localStorage.getItem("mother-" + key); } catch (e) { return null; } }
  function save(key, value) { try { localStorage.setItem("mother-" + key, value); } catch (e) { /* private mode */ } }
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function url(repo) { return "https://" + window.GITHUB_USER.toLowerCase() + ".github.io/" + encodeURIComponent(repo) + "/"; }

  function tile(site) {
    var li = el("li"), a = el("a"), text = el("div", "text"), shot = el("div", "shot");
    a.href = url(site.repo);
    a.style.setProperty("--bg", site.bg);
    a.style.setProperty("--fg", site.fg);
    text.append(el("h2", "", site.name));
    if (site[lang]) text.append(el("p", "", site[lang]));
    if (site.shot) {
      var img = el("img");
      img.src = "shots/" + site.shot; img.alt = ""; img.width = 880; img.height = 608;
      shot.append(img);
    } else {
      shot.classList.add("letter");
      shot.setAttribute("aria-hidden", "true");
      shot.textContent = site.name.charAt(0);
    }
    a.append(text, shot);
    li.append(a);
    return li;
  }

  function renderTiles() {
    document.getElementById("tiles").replaceChildren.apply(document.getElementById("tiles"),
      sites.filter(function (s) { return filter === "all" || s.group === filter; }).map(tile));
  }

  function render() {
    var t = TEXT[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    document.querySelector("[data-t=title]").textContent = t.title;
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    var used = GROUPS.filter(function (g) { return sites.some(function (s) { return s.group === g; }); });
    if (filter !== "all" && used.indexOf(filter) < 0) filter = "all";
    var bar = document.getElementById("filters");
    bar.replaceChildren.apply(bar, ["all"].concat(used).map(function (g) {
      var b = el("button", "", t[g]);
      b.type = "button";
      b.setAttribute("aria-pressed", String(g === filter));
      b.addEventListener("click", function () {
        filter = g;
        bar.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        renderTiles();
      });
      return b;
    }));
    renderTiles();
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { lang = b.dataset.lang; save("lang", lang); render(); });
  });
  render();

  // Ask GitHub which sites are online now: add new ones, drop ones that are gone.
  // If GitHub does not answer, the list from sites.js simply stays.
  fetch("https://api.github.com/users/" + window.GITHUB_USER + "/repos?per_page=100&sort=pushed")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (repos) {
      var online = repos.filter(function (r) { return r.has_pages && window.HIDDEN.indexOf(r.name) < 0; });
      if (!online.length) return;
      var before = sites.length;
      if (repos.length < 100) {
        sites = sites.filter(function (s) { return online.some(function (r) { return r.name === s.repo; }); });
      }
      var added = online.filter(function (r) { return !sites.some(function (s) { return s.repo === r.name; }); });
      if (!added.length && sites.length === before) return;
      added.forEach(function (r) {
        var name = r.name.replace(/[-_]+/g, " ");
        sites.push({ repo: r.name, name: name.charAt(0).toUpperCase() + name.slice(1), group: "other",
          bg: "#ffffff", fg: "#15171c", nl: r.description, en: r.description });
      });
      render();
    })
    .catch(function () {});
})();
