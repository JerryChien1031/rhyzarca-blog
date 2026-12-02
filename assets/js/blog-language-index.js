(() => {
    "use strict";
    // This runtime can appear in several post bodies on the same Blogger page.
    if (window.rhyzarcaListLanguage) return;
    window.rhyzarcaListLanguage = true;

    const preference = "rhyzarca-list-language";
    const catalogSelector = 'script[type="application/json"][data-rz-catalog]';
    const articleNav = "nav[data-rz-article][data-rz-lang]";
    const bodySelector = ".post-body, .entry-content";
    const labelPath = /^\/search\/label\/([^/]+)\/?$/;
    const language = value => /^en(?:-|$)/i.test(value || "") ? "en" : "zh-TW";
    const isList = url => url.origin === location.origin &&
        (url.pathname === "/" || labelPath.test(url.pathname) ||
        (/^\/search\/?$/.test(url.pathname) && !url.searchParams.has("q")));

    function remembered() {
        try { return language(localStorage.getItem(preference)); }
        catch { return "zh-TW"; }
    }

    function remember(lang) {
        try { localStorage.setItem(preference, lang); } catch { /* Storage may be disabled. */ }
    }

    function plainClick(event) {
        return !event.defaultPrevented && event.button === 0 && !event.ctrlKey &&
            !event.metaKey && !event.shiftKey && !event.altKey;
    }

    function el(tag, text) {
        const node = document.createElement(tag);
        if (text) node.textContent = text;
        return node;
    }

    function label(url) {
        const match = labelPath.exec(url.pathname);
        if (!match) return "";
        try { return decodeURIComponent(match[1]); } catch { return ""; }
    }

    function category(id) {
        const found = (window.RHYZARCA_CATEGORIES || []).find(c => c.id === id || c.aliases.includes(id));
        if (found) return found;
        // Post-embedded taxonomy can work even while the theme CDN is unavailable.
        for (const link of document.querySelectorAll("#rhyzarca-nav a[href]")) {
            if (!id || label(new URL(link.href)) !== id) continue;
            const names = /^(.*?)\s*\(([^)]+)\)$/.exec(link.textContent);
            if (names) return { id, name: names[1].trim(), english: names[2] };
        }
        return null;
    }

    const originalMenuText = new WeakMap();
    function updateMenu(lang, currentLabel) {
        // The published taxonomy owns #rhyzarca-nav and reapplies its labels on
        // DOM mutations. Keep its menu intact and render the English counterpart.
        const nativeMenu = document.getElementById("rhyzarca-nav");
        let englishMenu = document.querySelector("[data-rz-english-menu]");
        if (nativeMenu && lang === "en" && !englishMenu) {
            englishMenu = el("nav");
            englishMenu.dataset.rzEnglishMenu = "";
            englishMenu.lang = "en";
            englishMenu.setAttribute("aria-label", "Blog navigation");
            englishMenu.style.cssText = "padding:.75rem 1rem;margin-bottom:2rem;border-bottom:1px solid #e2e8f0";
            const box = el("div");
            box.style.cssText = "max-width:1000px;margin:auto;display:flex;flex-wrap:wrap;gap:1.5rem";
            for (const original of nativeMenu.querySelectorAll("a[href]")) {
                const target = new URL(original.href);
                const title = category(label(target))?.english ||
                    ({ "/": "Home", "/p/about.html": "About" })[target.pathname] || original.textContent;
                const link = el("a", title);
                if (isList(target)) target.searchParams.set("lang", "en");
                link.href = target.href;
                if (label(target) && label(target) === currentLabel) link.setAttribute("aria-current", "page");
                box.append(link);
            }
            englishMenu.append(box);
            nativeMenu.after(englishMenu);
        }
        if (nativeMenu) nativeMenu.hidden = lang === "en";
        if (englishMenu) englishMenu.hidden = lang !== "en";
        const links = document.querySelectorAll('.widget.PageList a[href], .widget.Label a[href]');
        for (const link of links) {
            const url = new URL(link.href, location.href);
            if (url.origin !== location.origin) continue;
            const title = category(label(url))?.english ||
                ({ "/": "Home", "/p/about.html": "About" })[url.pathname];
            if (title) localize(link, title, lang);
        }
        const selected = category(currentLabel);
        if (selected) {
            for (const span of document.querySelectorAll('.widget.Label li > span[dir="ltr"]')) {
                if ([selected.name, selected.english, selected.id].includes(span.textContent.trim())) {
                    localize(span, selected.english, lang);
                }
            }
        }
    }

    function localize(node, english, lang) {
        if (!originalMenuText.has(node)) originalMenuText.set(node, node.textContent);
        const text = lang === "en" ? english : originalMenuText.get(node);
        if (node.textContent !== text) node.textContent = text;
    }

    function widgetLanguage(rows) {
        const widgets = document.querySelectorAll(".widget.FeaturedPost, .widget.PopularPosts, .widget.BlogArchive");
        const originalUrls = new WeakMap();
        const originalAttributes = new WeakMap();
        const byPath = new Map();
        for (const row of rows) {
            for (const edition of [row.zh, row.en]) {
                if (validEdition(edition)) byPath.set(new URL(edition.url).pathname, row);
            }
        }
        let lang = "zh-TW";
        function attribute(node, name, english) {
            if (!originalAttributes.has(node)) originalAttributes.set(node, new Map());
            const original = originalAttributes.get(node);
            if (!original.has(name)) original.set(name, node.getAttribute(name));
            const value = lang === "en" ? english : original.get(name);
            if (value === null) node.removeAttribute(name);
            else node.setAttribute(name, value);
        }
        function refresh(widget) {
            for (const link of widget.querySelectorAll("a")) {
                const href = originalUrls.get(link) || link.getAttribute("href");
                if (!href || link.hasAttribute("hreflang") || link.hasAttribute("download")) continue;
                let url;
                try { url = new URL(href, location.href); } catch { continue; }
                const row = url.origin === location.origin && byPath.get(url.pathname);
                if (!row) continue;
                originalUrls.set(link, href);
                const edition = lang === "en" ? row.en : row.zh;
                link.removeAttribute("target"); // Blogger opens popular-post thumbnails separately by default.
                if (!validEdition(edition)) {
                    link.removeAttribute("href");
                    continue;
                }
                const target = new URL(edition.url);
                target.search = url.search;
                target.hash = url.hash;
                link.href = target.href;
                if (!validEdition(row.en)) continue;
                if (!link.childElementCount && link.textContent.trim()) localize(link, row.en.title, lang);
                const image = link.querySelector("img");
                if (image) attribute(image, "alt", row.en.title);
                if (link.hasAttribute("title")) attribute(link, "title", row.en.title);
                if (image?.hasAttribute("title")) attribute(image, "title", row.en.title);
                const snippet = link.closest(".post-summary, .item-content")?.querySelector("p, .item-snippet");
                if (snippet) localize(snippet, row.en.description, lang);
            }
        }
        for (const widget of widgets) {
            // Blogger can insert archive links after the reader expands a month.
            new MutationObserver(changes => {
                if (changes.some(change => [...change.addedNodes].some(node => node.nodeType === 1))) refresh(widget);
            }).observe(widget, { childList: true, subtree: true });
        }
        return next => {
            lang = next;
            widgets.forEach(refresh);
        };
    }

    function validEdition(edition) {
        if (!edition?.title || !edition.url) return false;
        try { return new URL(edition.url, location.href).origin === location.origin; }
        catch { return false; }
    }

    function catalog(doc) {
        for (const script of doc.querySelectorAll(catalogSelector)) {
            try {
                const rows = JSON.parse(script.textContent);
                if (Array.isArray(rows)) return rows.filter(row => row?.id && validEdition(row.zh));
            } catch { /* Another embedded copy may still be usable. */ }
        }
        return null;
    }

    async function start() {
        const url = new URL(location.href);
        if (!isList(url)) {
            // A direct article URL always determines its edition. Only a successful reader
            // switch, or following a link from the article to a list, sets the list preference.
            const nav = document.querySelector("#Blog1 " + articleNav);
            const body = nav?.closest(bodySelector);
            if (!body) return;
            const localizeWidgets = widgetLanguage(catalog(document) || []);
            let latest = language(nav.dataset.rzLang);
            localizeWidgets(latest);
            updateMenu(latest, "");
            const observer = new MutationObserver(() => {
                const current = body.querySelector(articleNav);
                if (!current || language(current.dataset.rzLang) === latest) return;
                latest = language(current.dataset.rzLang);
                remember(latest);
                localizeWidgets(latest);
                updateMenu(latest, "");
            });
            observer.observe(body, { childList: true });
            document.addEventListener("click", event => {
                const link = event.target.closest?.("a[href]");
                if (plainClick(event) && link && (!link.target || link.target === "_self") &&
                    isList(new URL(link.href))) remember(latest);
            }, true);
            return;
        }

        const native = document.querySelector("#Blog1 > .blog-posts");
        if (!native || document.querySelector("#rhyzarca-404")) return;
        let rows = catalog(document);
        // Empty label pages and the mobile summary template have no embedded
        // catalog. Request the desktop homepage explicitly, even on a mobile UA.
        if (!rows && (url.pathname !== "/" || url.searchParams.get("m") !== "0")) {
            try {
                const result = await fetch("/?m=0", { credentials: "same-origin" });
                if (result.ok) rows = catalog(new DOMParser().parseFromString(await result.text(), "text/html"));
            } catch { /* Keep Blogger's native index if the catalog cannot be read. */ }
        }
        if (!rows) return;
        installList(native, rows, url);
    }

    // Blogger renders full Chinese posts and clips pages by payload size. Its
    // native pager rounds the last post's timestamp to the minute, skipping any
    // posts from that minute. Its endpoint accepts whole seconds, not fractions.
    function repairNativePager(pager, rows, displayed, url) {
        const first = rows.findIndex(row => String(row.id) === displayed[0]);
        if (first < 0 || !displayed.every((id, i) => String(rows[first + i]?.id) === id)) return;
        const after = first + displayed.length;
        const listPath = label(url) ? url.pathname : "/search";
        const home = new URL(label(url) ? url.pathname : "/", url);
        if (url.searchParams.has("m")) home.searchParams.set("m", url.searchParams.get("m"));

        function wholeSecond(row) {
            return row.published.replace(/\.\d+(?=Z|[+-]\d\d:\d\d$)/, "");
        }

        function fromIndex(index, size) {
            if (!index) return new URL(home);
            // Two articles published in the same second cannot be separated by
            // a Blogger date cursor. The exact next Post remains a valid link.
            if (wholeSecond(rows[index - 1]) === wholeSecond(rows[index])) return new URL(rows[index].zh.url);
            const target = new URL(listPath, url);
            target.searchParams.set("updated-max", wholeSecond(rows[index - 1]));
            target.searchParams.set("max-results", String(size));
            if (home.searchParams.has("m")) target.searchParams.set("m", home.searchParams.get("m"));
            return target;
        }

        function amend(direction, target) {
            const name = "blog-pager-" + direction + "-link";
            let link = pager.querySelector("a." + name);
            if (!target) {
                if (link) link.remove();
                return;
            }
            if (!link) {
                const mobileHome = pager.querySelector(":scope > #blog-pager-home-link");
                const wrapper = el(mobileHome ? "div" : "span");
                if (mobileHome) wrapper.className = "mobile-link-button";
                wrapper.id = name;
                link = el("a", direction === "older" ? "較舊的文章" : "較新的文章");
                link.className = name;
                wrapper.append(link);
                const homeLink = mobileHome || pager.querySelector(":scope > .home-link");
                pager.insertBefore(wrapper, direction === "newer" ? pager.firstChild : homeLink);
            }
            link.href = target.href;
        }

        let older = null;
        if (after < rows.length) {
            older = fromIndex(after, 2);
            // Preserve an unusually short/long page for the reverse handoff.
            if (displayed.length !== 2 && isList(older)) older.searchParams.set("rz-from", displayed[0]);
        }
        const origin = url.searchParams.get("rz-from");
        const previous = origin ? rows.findIndex(row => String(row.id) === origin) : -1;
        const before = previous >= 0 && previous < first ? previous : Math.max(0, first - 2);
        amend("older", older);
        amend("newer", first > 0 ? fromIndex(before, first - before) : null);
    }

    function installList(native, rows, url) {
        const localizeWidgets = widgetLanguage(rows);
        const requested = label(url);
        const tag = category(requested)?.id || requested;
        const nativePosts = new Map();
        const byPath = new Map(rows.map(row => [new URL(row.zh.url, url).pathname, String(row.id)]));
        for (const post of native.querySelectorAll(".post-outer, .mobile-post-outer")) {
            const nav = post.querySelector(articleNav);
            const href = post.querySelector(".post-title a[href], .entry-title a[href], :scope > a[href]")?.href;
            const id = nav?.dataset.rzArticle || post.querySelector('[id^="post-body-"]')?.id.slice(10) ||
                (href && byPath.get(new URL(href).pathname));
            if (id) nativePosts.set(String(id), post);
        }
        // Blogger's native cursors can skip older Posts. English pages use every
        // verified edition in the catalog, in publication order, after label filtering.
        const inCategory = rows.filter(row => !tag || row.categories.includes(tag) || row.labels.includes(tag));
        const entries = inCategory.filter(row => validEdition(row.en));
        const available = new Map(entries.map(row => [String(row.id), row]));
        const pageSize = 7;
        const totalPages = Math.max(1, Math.ceil(entries.length / pageSize));
        const requestedPage = Number(url.searchParams.get("rz-page"));
        const initialPage = Number.isSafeInteger(requestedPage) ?
            Math.min(totalPages, Math.max(1, requestedPage)) : 1;
        const nativeUrl = new URL(url);
        nativeUrl.searchParams.delete("lang");
        nativeUrl.searchParams.delete("rz-page");
        let pageNumber = 0;

        function englishPageUrl(number) {
            // Only the native Chinese pager may carry Blogger's date cursors.
            const page = new URL(requested ? url.pathname : "/", url);
            if (url.searchParams.has("m")) page.searchParams.set("m", url.searchParams.get("m"));
            page.searchParams.set("lang", "en");
            if (number > 1) page.searchParams.set("rz-page", String(number));
            return page;
        }
        const controls = el("nav");
        controls.dataset.rzListLanguage = "";
        controls.setAttribute("aria-label", "列表語言 / List language");
        controls.style.cssText = "display:flex;gap:.45rem;flex-wrap:wrap;align-items:center;margin:.6rem 0 1.2rem";
        const english = el("section");
        english.dataset.rzEnglishList = "";
        english.lang = "en";
        english.setAttribute("aria-label", "Articles");
        const pager = native.parentNode.querySelector(":scope > .blog-pager");
        if (pager && nativePosts.size) repairNativePager(pager, inCategory, [...nativePosts.keys()], url);
        const originalDisplay = new Map();
        const cards = new Map();
        const buttons = new Map();
        let current = "zh-TW";
        let request;
        let readingId;
        let savedPoint;

        for (const [lang, text] of [["zh-TW", "繁體中文"], ["en", "English"]]) {
            const button = el("button", text);
            button.type = "button";
            button.lang = lang;
            button.dataset.rzListLang = lang;
            button.style.cssText = "font:inherit;color:inherit;border:1px solid currentColor;border-radius:.35rem;padding:.35rem .75rem;background:transparent;cursor:pointer;";
            button.addEventListener("click", () => {
                // On an older English page the native feed underneath may contain
                // only recent Posts. Use the real Chinese counterpart in that case.
                const reading = current === "en" && readingId ? cards.get(readingId)?.getBoundingClientRect() : null;
                // The last card can stay below the reading line when the browser
                // has reached the bottom. A visible source B still takes precedence.
                const id = reading && reading.bottom > 0 && reading.top < innerHeight ? readingId :
                    nearest() || (current === "en" && pageNumber > 1 ? cards.keys().next().value : null);
                change(lang, id, false);
            });
            buttons.set(lang, button);
            controls.append(button);
        }
        function renderPage(number) {
            if (pageNumber === number) return;
            pageNumber = number;
            cards.clear();
            english.replaceChildren();
            if (tag) english.append(el("h2", category(tag)?.english || tag));
            const offset = (number - 1) * pageSize;
            for (const row of entries.slice(offset, offset + pageSize)) {
                const id = String(row.id);
                const card = el("article");
                card.dataset.rzListArticle = id;
                card.style.cssText = "margin:1.2rem 0 2rem;overflow-wrap:anywhere";
                const heading = el("h3");
                const link = el("a", row.en.title);
                link.href = row.en.url;
                link.hreflang = "en";
                heading.append(link);
                card.append(heading);
                if (row.published) {
                    const stamp = el("time", String(row.published).slice(0, 10));
                    stamp.dateTime = row.published;
                    card.append(stamp);
                }
                if (row.en.description) card.append(el("p", row.en.description));
                english.append(card);
                cards.set(id, card);
            }
            if (!entries.length) english.append(el("p", "No English articles on this page."));
            if (totalPages > 1) {
                const paging = el("nav");
                paging.setAttribute("aria-label", "Article pages");
                paging.style.cssText = "display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em";
                const pageLink = (target, text, rel) => {
                    const link = el("a", text);
                    link.href = englishPageUrl(target).href;
                    link.rel = rel;
                    paging.append(link);
                };
                if (number > 1) pageLink(number - 1, "Newer articles", "prev");
                paging.append(el("span", "Page " + number + " of " + totalPages));
                if (number < totalPages) pageLink(number + 1, "Older articles", "next");
                english.append(paging);
            }
        }
        native.before(controls, english);
        // Blogger themes can set display on the containers, overriding HTML hidden.
        function display(node, on) {
            if (!node) return;
            if (!originalDisplay.has(node)) originalDisplay.set(node, node.style.display);
            node.style.display = on ? originalDisplay.get(node) : "none";
            node.hidden = !on;
        }

        function nearest() {
            const entries = current === "en" ? cards : nativePosts;
            const line = Math.min(120, innerHeight / 4);
            for (const [id, node] of entries) {
                const rect = node.getBoundingClientRect();
                if (rect.top <= line && rect.bottom >= line) return id;
            }
            return null;
        }

        function position(body) {
            const anchors = [body, ...body.querySelectorAll("h2,h3,h4")];
            const index = Math.max(0, anchors.findLastIndex(h => h.getBoundingClientRect().top <= 75));
            const top = anchors[index].getBoundingClientRect().top;
            const bottom = anchors[index + 1]?.getBoundingClientRect().top ?? body.getBoundingClientRect().bottom;
            return { index, fraction: Math.min(1, Math.max(0, (75 - top) / Math.max(1, bottom - top))) };
        }

        function align(body, point) {
            const anchors = [body, ...body.querySelectorAll("h2,h3,h4")];
            const index = Math.min(point.index, anchors.length - 1);
            const top = anchors[index].getBoundingClientRect().top;
            const bottom = anchors[index + 1]?.getBoundingClientRect().top ?? body.getBoundingClientRect().bottom;
            window.scrollBy({ top: top + point.fraction * (bottom - top) - 75, behavior: "instant" });
        }

        async function expand(id, point) {
            const row = available.get(id);
            const card = cards.get(id);
            const controller = new AbortController();
            request = controller;
            try {
                const result = await fetch(row.en.url, { credentials: "same-origin", signal: controller.signal });
                if (!result.ok || new URL(result.url).pathname !== new URL(row.en.url, url).pathname) return;
                const doc = new DOMParser().parseFromString(await result.text(), "text/html");
                const nav = [...doc.querySelectorAll(articleNav)].find(n =>
                    n.dataset.rzArticle === id && language(n.dataset.rzLang) === "en" &&
                    [...n.querySelectorAll("a[href][hreflang]")].some(link =>
                        language(link.hreflang) === "zh-TW" &&
                        new URL(link.getAttribute("href"), result.url).pathname === new URL(row.zh.url, url).pathname));
                const body = nav?.closest(bodySelector);
                if (!body || controller.signal.aborted || current !== "en") return;
                body.querySelectorAll("script").forEach(script => script.remove());
                const reader = document.importNode(body, true);
                reader.removeAttribute("id");
                reader.dataset.rzExpanded = "";
                const stay = card.getBoundingClientRect().top < innerHeight &&
                    card.getBoundingClientRect().bottom > 0;
                card.append(reader);
                if (stay && point) align(reader, point);
            } catch { /* The card still links directly to this article's English edition. */ }
        }

        function change(lang, id, inside, persist = true) {
            if (persist) remember(lang);
            if (current !== lang) request?.abort();
            const old = current;
            const previous = old === "en" ? cards.get(id) : nativePosts.get(id);
            const source = previous?.querySelector(bodySelector);
            const point = source ? position(source) : null;
            if (old === "zh-TW" && lang === "en") {
                readingId = id;
                savedPoint = point;
            }
            const isEnglish = lang === "en";
            if (!isEnglish && old === "en" && id && !nativePosts.has(id) && available.has(id)) {
                location.assign(available.get(id).zh.url);
                return;
            }
            if (isEnglish) {
                const index = id ? entries.findIndex(row => String(row.id) === id) : -1;
                const page = index >= 0 ? 1 + Math.floor(index / pageSize) : (pageNumber || initialPage);
                renderPage(page);
                if (persist) history.replaceState(history.state, "", englishPageUrl(page));
            } else if (persist && old === "en") {
                history.replaceState(history.state, "", nativeUrl);
            }
            current = lang;
            display(native, !isEnglish);
            display(pager, !isEnglish);
            display(document.getElementById("rhyzarca-category-description"), !isEnglish);
            display(english, isEnglish);
            for (const [value, button] of buttons) {
                button.setAttribute("aria-pressed", String(value === lang));
                button.style.fontWeight = value === lang ? "bold" : "normal";
            }
            localizeWidgets(lang);
            updateMenu(lang, requested);
            if (old === lang) return;
            const target = isEnglish ? cards.get(id) : nativePosts.get(id);
            if (target) {
                target.scrollIntoView({ block: "start", behavior: "instant" });
                if (!isEnglish) {
                    const targetBody = target.querySelector(bodySelector);
                    const restore = point || (id === readingId ? savedPoint : null);
                    if (restore && targetBody) align(targetBody, restore);
                }
            }
            if (isEnglish && (inside || point) && target) expand(id, point);
            if (!isEnglish) english.querySelectorAll("[data-rz-expanded]").forEach(node => node.remove());
        }

        // This must run before the article reader's bubbling handler. One action in
        // post B changes the whole list and expands B's matching English edition.
        document.addEventListener("click", event => {
            if (!plainClick(event)) return;
            const link = event.target.closest?.("a[href][hreflang]");
            const nav = link?.closest(articleNav);
            if (!nav || (link.target && link.target !== "_self") || link.hasAttribute("download") ||
                (!native.contains(nav) && !english.contains(nav))) return;
            const id = nav.dataset.rzArticle;
            const row = available.get(id);
            if (!row) return;
            const next = language(link.hreflang);
            const expected = next === "en" ? row.en : row.zh;
            const to = new URL(link.href);
            if (to.origin !== location.origin || to.pathname !== new URL(expected.url, url).pathname) return;
            event.preventDefault();
            event.stopPropagation();
            change(next, id, true);
        }, true);

        // Explicit language and page in a shared URL also work without storage.
        // Use a persisted preference only for ordinary, language-neutral list URLs.
        function urlLanguage() {
            const choice = new URL(location.href).searchParams.get("lang");
            return choice === "en" || choice === "zh-TW" ? choice : remembered();
        }
        change(urlLanguage(), null, false, false);
        window.addEventListener("pageshow", event => {
            if (event.persisted && urlLanguage() !== current) change(urlLanguage(), nearest(), false, false);
        });
    }

    // Article scripts can run while Blogger is still parsing the first post.
    // Let the theme finish constructing its navigation and category description.
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => setTimeout(start, 0), { once: true });
    } else { queueMicrotask(start); }
})();
