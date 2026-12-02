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
    const archivePath = /^\/(\d{4})\/(0[1-9]|1[0-2])\/?$/;
    const language = value => /^en(?:-|$)/i.test(value || "") ? "en" : "zh-TW";
    const isList = url => url.origin === location.origin &&
        (url.pathname === "/" || labelPath.test(url.pathname) || archivePath.test(url.pathname) ||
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

    // Translate only the theme's own text nodes. Blogger embeds links, counts
    // and form controls beside these labels, and they must survive a round trip.
    // Escape punctuation that Blogger rewrites as HTML entities in script text.
    function listChrome() {
        const brand = "Rhyzarca Blog - 認知\u3001價值觀\u3001選擇變化的記錄";
        const englishBrand = "Rhyzarca Blog \u2014 A Record of Changing Ideas, Values, and Choices";
        const labels = new Map(Object.entries({
            [brand]: englishBrand, "搜尋此網誌": "Search this blog", "關於我": "About me",
            "關於 Jerry Chien": "About Jerry Chien", "舉報濫用": "Report abuse",
            "標籤": "Labels", "網誌封存": "Blog archive", "精選文章": "Featured post",
            "熱門文章": "Popular posts", "首頁": "Home", "(移至\u2026)": "(Go to\u2026)",
            "查看網絡版本": "View desktop version", "查看流動版": "View mobile version",
            "訂閱\uff1a": "Subscribe to: ", "文章 (Atom)": "Posts (Atom)", "返回首頁": "Back to home",
            "GitHub 原始碼": "Source on GitHub", "Atom RSS 訂閱": "Subscribe to the Atom feed",
            "本站文章思想與分錄依據": "Ideas and entries on this blog are licensed under ",
            "條款釋出\u3002": ".",
            "所有認知軌跡皆具備確定性版本溯源與主權防禦邊界\u3002":
                "Each record of how an idea developed can be traced to a specific version and has defined boundaries of control.",
        }));
        const month = new Intl.DateTimeFormat("en", { month: "long", timeZone: "UTC" });
        const changes = [];
        const attributes = [];
        function attribute(node, name, translated) {
            attributes.push([node, name, node.getAttribute(name), translated]);
        }
        const regions = document.querySelectorAll("#Header1 .title, .widget > h2, .widget.Profile .profile-link, " +
            ".report_abuse, .widget.BlogArchive .archivedate > a, .widget.PageList option, " +
            "#Blog1 .feed-links, .mobile-desktop-link, .blog-mobile-link, #rhyzarca-footer .footer-license, " +
            "#rhyzarca-footer .footer-links, .widget.Profile .profile-textblock");
        for (const region of regions) {
            const walker = document.createTreeWalker(region, NodeFilter.SHOW_TEXT);
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                const source = node.data.trim();
                if (!source) continue;
                let translated = labels.get(source);
                const date = source.match(/^(\d{1,2})月\s*(\d{4})$/);
                if (date && +date[1] >= 1 && +date[1] <= 12) {
                    translated = month.format(Date.UTC(+date[2], +date[1] - 1)) + " " + date[2];
                }
                if (region.matches(".profile-textblock") && source.startsWith("Jerry Chien\uff5cAI系統架構師")) {
                    translated = "Jerry Chien is an AI systems architect who studies the Sovereign State Layer for individuals " +
                        "and how people and AI can share governance. As computing power becomes a commodity and models change " +
                        "rapidly, he argues that human judgment draws its value from real-world constraints, the weight people " +
                        "give competing values, and the way their thinking changes over time.";
                }
                if (translated) changes.push([node, node.data, translated]);
            }
        }
        const search = document.querySelector(".widget.BlogSearch input.gsc-search-button");
        if (search) attribute(search, "value", "Search");
        const input = document.querySelector(".widget.BlogSearch input[name=q]");
        if (input) attribute(input, "aria-label", "Search this blog");
        attribute(document.documentElement, "lang", "en");
        for (const link of document.querySelectorAll("#Header1 .title a[href], .widget.PageList a[href], " +
                ".widget.Label a[href], .widget.BlogArchive .archivedate > a[href], .footer-links a[href], " +
                ".mobile-desktop-link a[href], .blog-mobile-link a[href], " +
                ".widget.PageList option[value]")) {
            const key = link.tagName === "OPTION" ? "value" : "href";
            const path = link.getAttribute(key);
            if (!path) continue;
            const dest = new URL(path, location.href);
            if (!isList(dest)) continue;
            dest.searchParams.set("lang", "en");
            attribute(link, key, dest.href);
        }
        const title = document.title;
        return lang => {
            const en = lang === "en";
            changes.forEach(([node, original, translated]) => { node.data = en ? translated : original; });
            for (const [node, key, original, translated] of attributes) {
                const value = en ? translated : original;
                if (value === null) node.removeAttribute(key);
                else node.setAttribute(key, value);
            }
            document.title = en ? title.replace(brand, englishBrand) : title;
        };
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
        const localizeChrome = listChrome();
        const mobile = document.body.classList.contains("mobile") || !!native.querySelector(".mobile-post-outer");
        const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "Asia/Taipei" });
        const requested = label(url);
        const tag = category(requested)?.id || requested;
        const archive = url.pathname.match(archivePath);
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
        const monthFormat = new Intl.DateTimeFormat("en-CA", {
            year: "numeric", month: "2-digit", timeZone: "Asia/Taipei",
        });
        const inCategory = rows.filter(row =>
            (!tag || row.categories.includes(tag) || row.labels.includes(tag)) &&
            (!archive || monthFormat.format(new Date(row.published)) === archive[1] + "-" + archive[2]));
        const entries = inCategory.filter(row => validEdition(row.en));
        const available = new Map(entries.map(row => [String(row.id), row]));
        // A shared list chapter can open before any full articles are loaded,
        // or on the mobile summary layout. Its permanent article has the target in the HTML.
        const sharedChapter = /^#rz-list-(\d+)-(.+)$/.exec(url.hash);
        if (sharedChapter && available.has(sharedChapter[1])) {
            const article = new URL(available.get(sharedChapter[1]).en.url);
            article.hash = sharedChapter[2];
            location.replace(article.href);
            return;
        }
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
            const page = new URL(requested || archive ? url.pathname : "/", url);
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
        english.className = "blog-posts hfeed";
        english.dataset.rzEnglishList = "";
        english.lang = "en";
        english.setAttribute("aria-label", "Articles");
        const pager = native.parentNode.querySelector(":scope > .blog-pager");
        if (pager && nativePosts.size && !archive) repairNativePager(pager, inCategory, [...nativePosts.keys()], url);
        const originalDisplay = new Map();
        const cards = new Map();
        const buttons = new Map();
        let current = "zh-TW";
        let request;
        let observer;
        let readingAnchor;
        let pending = new Map();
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
                change(lang, id);
            });
            buttons.set(lang, button);
            controls.append(button);
        }
        function dateGroup(stamp, label) {
            const group = el("div");
            group.className = mobile ? "mobile-date-outer date-outer" : "date-outer";
            if (label) {
                const header = el(mobile ? "div" : "h2");
                header.className = "date-header";
                const span = el("span");
                const date = el("time", label);
                date.dateTime = stamp;
                span.append(date);
                header.append(span);
                group.append(header);
            }
            english.append(group);
            if (mobile) return group;
            const posts = el("div");
            posts.className = "date-posts";
            group.append(posts);
            return posts;
        }

        function makeEntry(row) {
            const id = String(row.id);
            const outer = el("article");
            outer.dataset.rzListArticle = id;
            const link = el("a");
            link.href = row.en.url;
            link.hreflang = "en";
            const heading = el("h3");
            const body = el("div");
            if (mobile) {
                outer.className = "mobile-post-outer";
                heading.className = "mobile-index-title entry-title";
                heading.textContent = row.en.title;
                const arrow = el("div", "\u203a");
                arrow.className = "mobile-index-arrow";
                arrow.setAttribute("aria-hidden", "true");
                const contents = el("div");
                contents.className = "mobile-index-contents";
                body.className = "post-body";
                body.textContent = row.en.description;
                contents.append(body);
                link.append(heading, arrow, contents);
                outer.append(link);
            } else {
                outer.className = "post-outer";
                const post = el("div");
                post.className = "post hentry uncustomized-post-template";
                heading.className = "post-title entry-title";
                link.textContent = row.en.title;
                heading.append(link);
                body.className = "post-body entry-content";
                body.append(el("p", row.en.description));
                post.append(heading, body);
                outer.append(post);
            }
            cards.set(id, outer);
            return outer;
        }

        function renderPage(number) {
            if (pageNumber === number) return;
            pageNumber = number;
            cards.clear();
            english.replaceChildren();
            if (tag) english.append(el("h2", category(tag)?.english || tag));
            const offset = (number - 1) * pageSize;
            let group;
            let previousDate;
            for (const row of entries.slice(offset, offset + pageSize)) {
                const date = dateFormat.format(new Date(row.published));
                if (mobile || date !== previousDate) group = dateGroup(row.published, date !== previousDate ? date : "");
                group.append(makeEntry(row));
                previousDate = date;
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

        function entryFooter(row, doc, post) {
            const footer = el("footer");
            footer.className = "post-footer";
            const line = el("div");
            line.className = "post-footer-line post-footer-line-1";
            const permalink = el("a", dateFormat.format(new Date(row.published)));
            permalink.href = row.en.url;
            line.append(permalink);
            if (doc.getElementById("comments")) {
                const comments = el("a", "Comments");
                comments.href = row.en.url + "#comments";
                line.append(" \u00b7 ", comments);
            }
            const shares = { email: "Email", blog: "BlogThis!", twitter: "X", facebook: "Facebook", pinterest: "Pinterest" };
            for (const source of post?.querySelectorAll(".post-footer a.share-button[href]") || []) {
                const dest = new URL(source.getAttribute("href"), row.en.url);
                const target = dest.searchParams.get("target");
                if (dest.origin !== "https://www.blogger.com" || !dest.pathname.startsWith("/share-page/") ||
                    !Object.hasOwn(shares, target)) continue;
                const share = el("a", shares[target]);
                share.href = dest.href;
                share.target = "_blank";
                share.rel = "noopener noreferrer";
                share.setAttribute("aria-label", "Share via " + shares[target]);
                line.append(" \u00b7 ", share);
            }
            footer.append(line);
            if (row.labels.length) {
                const tags = el("div", "Labels: ");
                tags.className = "post-footer-line post-labels";
                row.labels.forEach((tag, index) => {
                    const link = el("a", category(tag)?.english || tag);
                    link.href = "/search/label/" + encodeURIComponent(tag) + "?lang=en";
                    link.rel = "tag";
                    if (index) tags.append(", ");
                    tags.append(link);
                });
                footer.append(tags);
            }
            return footer;
        }

        async function loadBody(id, signal) {
            const row = available.get(id);
            const card = cards.get(id);
            try {
                const result = await fetch(row.en.url, { credentials: "same-origin", signal });
                const destination = new URL(result.url);
                if (!result.ok || destination.origin !== location.origin ||
                    destination.pathname !== new URL(row.en.url).pathname) return;
                const doc = new DOMParser().parseFromString(await result.text(), "text/html");
                const nav = [...doc.querySelectorAll("#Blog1 " + articleNav)].find(n =>
                    n.dataset.rzArticle === id && language(n.dataset.rzLang) === "en" &&
                    [...n.querySelectorAll("a[href][hreflang]")].some(link =>
                        language(link.hreflang) === "zh-TW" &&
                        new URL(link.getAttribute("href"), result.url).href === row.zh.url));
                const edition = nav?.closest('[data-rz-edition-body][lang="en"]');
                if (!edition || signal.aborted || current !== "en" || cards.get(id) !== card) return;
                edition.querySelectorAll("script").forEach(script => script.remove());
                const reader = document.importNode(edition, true);
                reader.dataset.rzExpanded = "";
                // The Chinese original stays in the list DOM. Give the English
                // copy its own fragment targets even when both editions use the same IDs.
                const fragments = new Map();
                for (const heading of reader.querySelectorAll("[data-rz-toc-target][id]")) {
                    const original = "#" + heading.id;
                    heading.id = "rz-list-" + id + "-" + heading.id;
                    fragments.set(original, "#" + heading.id);
                }
                for (const link of reader.querySelectorAll('a[href^="#"]')) {
                    const target = fragments.get(link.getAttribute("href"));
                    if (target) link.setAttribute("href", target);
                }
                const images = [...reader.querySelectorAll("img")];
                images.slice(1).forEach(image => { image.loading = "lazy"; });
                const body = card.querySelector(bodySelector);
                body.replaceChildren(reader);
                body.after(entryFooter(row, doc, nav.closest(".post")));
                return body;
            } catch { /* The card still links directly to this article's English edition. */ }
        }

        function expand(id) {
            const existing = cards.get(id)?.querySelector("[data-rz-expanded]");
            if (existing) return Promise.resolve(existing.parentNode);
            if (!pending.has(id)) pending.set(id, loadBody(id, request.signal));
            return pending.get(id);
        }

        function showBodies(id, point) {
            if (mobile || !cards.size) return;
            const first = cards.has(id) ? id : cards.keys().next().value;
            request = new AbortController();
            const signal = request.signal;
            const anchor = point ? { id: first, point } : null;
            readingAnchor = anchor;
            expand(first).then(body => {
                if (signal.aborted) return;
                if (body && anchor && readingAnchor === anchor) {
                    align(body, point);
                    const cover = body.querySelector("img");
                    if (cover && !cover.complete) cover.addEventListener("load", () => {
                        if (readingAnchor === anchor && !signal.aborted) align(body, point);
                    }, { once: true, signal });
                }
            });
            if (!("IntersectionObserver" in window)) {
                for (const key of cards.keys()) expand(key);
                return;
            }
            observer = new IntersectionObserver(items => {
                if (signal.aborted) return;
                for (const item of items) {
                    if (!item.isIntersecting) continue;
                    observer.unobserve(item.target);
                    expand(item.target.dataset.rzListArticle);
                }
            }, { rootMargin: "200px" });
            for (const [key, card] of cards) if (key !== first) observer.observe(card);
        }

        for (const event of ["wheel", "touchstart", "pointerdown", "keydown"]) {
            window.addEventListener(event, () => { readingAnchor = null; }, { passive: true });
        }

        function change(lang, id, persist = true) {
            if (persist) remember(lang);
            const old = current;
            const previous = old === "en" ? cards.get(id) : nativePosts.get(id);
            const source = previous?.querySelector(bodySelector);
            const point = source ? position(source) : null;
            if (old === "zh-TW" && lang === "en") {
                readingId = id;
                savedPoint = point;
            }
            const isEnglish = lang === "en";
            if (old !== lang) {
                observer?.disconnect();
                request?.abort();
                pending = new Map();
                readingAnchor = null;
            }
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
            localizeChrome(lang);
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
            if (isEnglish) showBodies(id, point);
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
            change(next, id);
        }, true);

        // Explicit language and page in a shared URL also work without storage.
        // Use a persisted preference only for ordinary, language-neutral list URLs.
        function urlLanguage() {
            const choice = new URL(location.href).searchParams.get("lang");
            return choice === "en" || choice === "zh-TW" ? choice : remembered();
        }
        change(urlLanguage(), null, false);
        window.addEventListener("pageshow", event => {
            if (event.persisted && urlLanguage() !== current) change(urlLanguage(), nearest(), false);
        });
    }

    // Article scripts can run while Blogger is still parsing the first post.
    // Let the theme finish constructing its navigation and category description.
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => setTimeout(start, 0), { once: true });
    } else { queueMicrotask(start); }
})();
