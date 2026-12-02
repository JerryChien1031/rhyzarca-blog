(() => {
    "use strict";
    const marker = "nav[data-rz-article][data-rz-lang]";
    const bodySelector = ".post-body, .entry-content";
    const pagePath = /^\/(?:\d{4}\/\d{2}|p)\/[^/]+\.html$/;
    const key = "rhyzarcaLanguage";
    if (window[key]) return;
    window[key] = true;

    const requests = new WeakMap();
    const historyEntries = new Map();
    let endPositionRepair = () => {};
    let activeHistoryId;

    function articleTitle(body) {
        return body.closest(".post, .hentry, .post-outer, article")
            ?.querySelector(".post-title, .entry-title");
    }
    function currentUrl(nav, title) {
        const value = nav.dataset.rzSelf || title?.querySelector("a[href]")?.href ||
            (pagePath.test(location.pathname) ? location.origin + location.pathname : null);
        return value ? new URL(value, location.href) : null;
    }
    function samePage(a, b) {
        return a.origin === b.origin && a.pathname === b.pathname;
    }
    function articleSections(body) {
        return [body, ...[...body.querySelectorAll("h2,h3,h4")].filter(heading =>
            !heading.closest("nav, #rhyzarca-toc"))];
    }
    function excerptPosition(body) {
        const nav = body.querySelector(marker);
        const inset = Math.max(0, Math.min(innerHeight / 2, nav?.getBoundingClientRect().height || 0)) + 8;
        const points = articleSections(body);
        // A reader can see the next heading just below the sticky control.
        // Use its screen position directly instead of estimating progress in the previous section.
        const close = points.flatMap((node, index) => {
            const y = node.getBoundingClientRect().top;
            return index && Math.abs(y - inset) <= Math.min(150, innerHeight / 5)
                ? [{ index, section: node.dataset.rzSection, y }] : [];
        }).sort((a, b) => Math.abs(a.y - inset) - Math.abs(b.y - inset))[0];
        if (close) return close;
        const index = points.findLastIndex(point => point.getBoundingClientRect().top <= inset);
        if (index < 0 || body.getBoundingClientRect().bottom < inset) return null;
        const top = points[index].getBoundingClientRect().top;
        const bottom = points[index + 1]?.getBoundingClientRect().top ?? body.getBoundingClientRect().bottom;
        return { index, section: points[index].dataset.rzSection,
            ratio: Math.min(1, Math.max(0, (inset - top) / Math.max(1, bottom - top))), inset };
    }
    function restore(body, point) {
        if (!point) return;
        const points = articleSections(body);
        const anchor = (point.section && points.find(node => node.dataset.rzSection === point.section)) ||
            points[point.index];
        if (!anchor) return;
        const top = anchor.getBoundingClientRect().top;
        const bottom = points[points.indexOf(anchor) + 1]?.getBoundingClientRect().top ?? body.getBoundingClientRect().bottom;
        const delta = point.y !== undefined ? top - point.y : top + point.ratio * (bottom - top) - point.inset;
        if (Math.abs(delta) > 0.5) window.scrollBy({ top: delta, behavior: "instant" });
    }
    function snapshot(body, nav, url, doc) {
        const copy = body.cloneNode(true);
        copy.querySelectorAll("script").forEach(script => script.remove());
        copy.querySelector(marker).dataset.rzSelf = url.href;
        return { copy, title: nav.dataset.rzTitle, lang: nav.dataset.rzLang, url,
            tabTitle: doc.title, description: nav.dataset.rzDescription ??
                doc.head.querySelector('meta[name="description"], meta[property="og:description"]')?.content };
    }
    function detailMetadata(body, nav, url, description) {
        const lang = nav.dataset.rzLang;
        body.lang = lang;
        document.documentElement.lang = lang;
        // Blogger may also emit a second, placeholder canonical. Use the verified
        // public edition URL for the single canonical and both reciprocal alternates.
        const head = document.head;
        const canonicals = [...head.querySelectorAll('link[rel="canonical"]')];
        const canonical = canonicals.shift() || head.appendChild(document.createElement("link"));
        canonical.rel = "canonical";
        canonical.href = url.href;
        canonicals.forEach(duplicate => duplicate.remove());
        const alternatives = new Map([[lang, url.href]]);
        for (const link of nav.querySelectorAll("a[href][hreflang]")) {
            const other = new URL(link.getAttribute("href"), url);
            if (other.origin === url.origin && pagePath.test(other.pathname) && !samePage(other, url)) {
                alternatives.set(link.hreflang, other.href);
            }
        }
        for (const old of head.querySelectorAll('link[rel~="alternate"][hreflang]')) {
            if ([...alternatives.keys()].some(language => language.toLowerCase() === old.hreflang.toLowerCase())) {
                old.remove();
            }
        }
        for (const [language, href] of alternatives) {
            const link = document.createElement("link");
            link.rel = "alternate";
            link.hreflang = language;
            link.href = href;
            head.append(link);
        }
        for (const node of head.querySelectorAll('meta[property="og:url"]')) node.content = url.href;
        for (const node of head.querySelectorAll('meta[property="og:title"]')) node.content = nav.dataset.rzTitle;
        if (description !== undefined) {
            let meta = head.querySelector('meta[name="description"]');
            if (!meta) {
                meta = head.appendChild(document.createElement("meta"));
                meta.name = "description";
            }
            meta.content = description;
            for (const node of head.querySelectorAll('meta[property="og:description"]')) node.content = description;
        }
        // Blogger's outer pager belongs to the page that was first loaded. On
        // standalone bilingual articles use the edition-specific, published links.
        for (const item of document.querySelectorAll("#blog-pager-newer-link, #blog-pager-older-link")) {
            item.hidden = lang === "en" || Boolean(body.querySelector("nav[data-rz-pager]"));
        }
    }
    function initializeDetail() {
        if (!pagePath.test(location.pathname)) return;
        const nav = document.querySelector(marker);
        const body = nav?.closest(bodySelector);
        if (!body) return;
        const url = currentUrl(nav, articleTitle(body));
        if (url && samePage(url, new URL(location.href))) detailMetadata(body, nav, url, nav.dataset.rzDescription);
    }
    function show(body, edition, standalone, point) {
        endPositionRepair();
        const fragment = edition.copy.cloneNode(true);
        const sizes = new Map([...body.querySelectorAll("img")].filter(img =>
            img.naturalWidth && img.naturalHeight).map(img => [img.src, [img.naturalWidth, img.naturalHeight]]));
        for (const image of fragment.querySelectorAll("img")) {
            const size = sizes.get(image.src);
            if (size && !image.hasAttribute("width") && !image.hasAttribute("height")) {
                image.width = size[0];
                image.height = size[1];
            }
        }
        // Native scroll anchoring and history restoration otherwise compete with
        // the mapped position as Blogger lays out the replacement images and frames.
        const root = document.documentElement;
        const originalAnchor = root.style.overflowAnchor;
        root.style.overflowAnchor = "none";
        const title = articleTitle(body);
        const link = title?.querySelector("a[href]");
        if (link) link.href = edition.url.href;
        if (edition.title && title) (link || title).textContent = edition.title;
        body.replaceChildren(...fragment.childNodes);
        body.lang = edition.lang;
        if (standalone) {
            document.title = edition.tabTitle;
            detailMetadata(body, body.querySelector(marker), edition.url, edition.description);
        }
        body.querySelector(marker + " a")?.focus({ preventScroll: true });
        const controller = new AbortController();
        const signal = controller.signal;
        let frame;
        const align = () => {
            if (signal.aborted) return;
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => restore(body, point));
        };
        const observer = new ResizeObserver(align);
        observer.observe(body);
        const finish = () => {
            controller.abort();
            observer.disconnect();
            cancelAnimationFrame(frame);
            clearTimeout(timer);
            root.style.overflowAnchor = originalAnchor;
            endPositionRepair = () => {};
        };
        const timer = setTimeout(finish, 1800);
        endPositionRepair = finish;
        for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) {
            window.addEventListener(type, finish, { passive: true, capture: true, signal });
        }
        body.addEventListener("load", align, { capture: true, signal });
        restore(body, point);
        align();
    }
    function unavailable(nav) {
        let status = nav.querySelector("[role=status]");
        if (!status) {
            status = document.createElement("span");
            status.setAttribute("role", "status");
            nav.append(" ", status);
        }
        status.textContent = nav.dataset.rzLang === "en" ? "Translation unavailable." : "目前無法開啟本篇譯文。";
    }
    async function switchEdition(body, nav, link, from, to) {
        requests.get(body)?.abort();
        const request = new AbortController();
        requests.set(body, request);
        const standalone = pagePath.test(location.pathname) && samePage(from, new URL(location.href));
        try {
            const response = await fetch(to, { signal: request.signal, credentials: "same-origin" });
            if (!response.ok || !samePage(new URL(response.url), to)) throw Error("No edition");
            const doc = new DOMParser().parseFromString(await response.text(), "text/html");
            if (requests.get(body) !== request || !nav.isConnected) return;
            const target = [...doc.querySelectorAll(marker)].find(candidate =>
                candidate.dataset.rzArticle === nav.dataset.rzArticle &&
                candidate.dataset.rzLang.toLowerCase() === link.hreflang.toLowerCase() &&
                (!candidate.dataset.rzSelf || samePage(new URL(candidate.dataset.rzSelf, response.url), to)) &&
                [...candidate.querySelectorAll("a[href][hreflang]")].some(back =>
                    back.hreflang.toLowerCase() === nav.dataset.rzLang.toLowerCase() &&
                    samePage(new URL(back.getAttribute("href"), response.url), from)));
            const sourceBody = target?.closest(bodySelector);
            if (!sourceBody) {
                unavailable(nav);
                return;
            }

            const point = excerptPosition(body);
            const edition = snapshot(sourceBody, target, to, doc);
            if (standalone) {
                history.scrollRestoration = "manual";
                const current = historyEntries.has(history.state?.[key]) ? history.state[key] : crypto.randomUUID();
                historyEntries.set(current, { body, point, edition: snapshot(body, nav, from, document) });
                history.replaceState({ ...history.state, [key]: current }, "");
                activeHistoryId = crypto.randomUUID();
                historyEntries.set(activeHistoryId, { body, point, edition });
                history.pushState({ ...history.state, [key]: activeHistoryId }, "", to);
            }
            show(body, edition, standalone, point);
        } catch (error) {
            if (request.signal.aborted || !nav.isConnected) return;
            unavailable(nav);
        } finally {
            if (requests.get(body) === request) requests.delete(body);
        }
    }
    document.addEventListener("click", event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
            event.altKey || event.shiftKey) return;
        const link = event.target.closest?.("a[href][hreflang]");
        if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
        const nav = link.closest(marker);
        const body = nav?.closest(bodySelector);
        if (!body) return;
        const from = currentUrl(nav, articleTitle(body));
        const to = new URL(link.href);
        if (!from || from.origin !== location.origin || to.origin !== location.origin ||
            !pagePath.test(to.pathname) || samePage(from, to)) return;
        event.preventDefault();
        switchEdition(body, nav, link, from, to);
    });
    window.addEventListener("popstate", event => {
        const id = event.state?.[key];
        if (id === activeHistoryId) return;
        const entry = historyEntries.get(id);
        if (!entry || !entry.body.isConnected) {
            // A hard reload can leave older same-document history entries whose
            // snapshots no longer exist. A plain heading fragment needs no reload.
            const nav = document.querySelector(marker);
            if (nav?.dataset.rzSelf && pagePath.test(location.pathname) &&
                !samePage(new URL(nav.dataset.rzSelf, location.href), new URL(location.href))) location.reload();
            return;
        }
        requests.get(entry.body)?.abort();
        const previous = historyEntries.get(activeHistoryId);
        if (previous) previous.point = excerptPosition(previous.body);
        activeHistoryId = id;
        show(entry.body, entry.edition, true, entry.point);
    });
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeDetail, { once: true });
    } else {
        initializeDetail();
    }
})();
