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
    let activeHistoryId;
    let nextId = 0;

    function articleTitle(body) {
        return body.closest(".post, .hentry, .post-outer, article")
            ?.querySelector(".post-title, .entry-title");
    }
    function currentUrl(nav, title) {
        const value = nav.dataset.rzSelf || title?.querySelector("a[href]")?.href ||
            (pagePath.test(location.pathname) ? location.href : null);
        return value ? new URL(value, location.href) : null;
    }
    function samePage(a, b) {
        return a.origin === b.origin && a.pathname === b.pathname;
    }
    function excerptPosition(body) {
        const nav = body.querySelector(marker);
        const inset = Math.max(0, Math.min(innerHeight / 2, nav?.getBoundingClientRect().height || 0)) + 8;
        const points = [body, ...body.querySelectorAll("h2,h3,h4")];
        const index = points.findLastIndex(point => point.getBoundingClientRect().top <= inset);
        if (index < 0 || body.getBoundingClientRect().bottom < inset) return null;
        const top = points[index].getBoundingClientRect().top;
        const bottom = points[index + 1]?.getBoundingClientRect().top ?? body.getBoundingClientRect().bottom;
        return { index, ratio: Math.min(1, Math.max(0, (inset - top) / Math.max(1, bottom - top))), inset };
    }
    function restore(body, point) {
        if (!point) return;
        const points = [body, ...body.querySelectorAll("h2,h3,h4")];
        const anchor = points[point.index];
        if (!anchor) return;
        const top = anchor.getBoundingClientRect().top;
        const bottom = points[point.index + 1]?.getBoundingClientRect().top ?? body.getBoundingClientRect().bottom;
        window.scrollBy({ top: top + point.ratio * (bottom - top) - point.inset, behavior: "instant" });
    }
    function snapshot(body, nav, url, tabTitle, canonical) {
        const copy = body.cloneNode(true);
        copy.querySelectorAll("script").forEach(script => script.remove());
        copy.querySelector(marker).dataset.rzSelf = url.href;
        return { copy, title: nav.dataset.rzTitle, lang: nav.dataset.rzLang, url, tabTitle, canonical };
    }
    function show(body, edition, standalone) {
        const title = articleTitle(body);
        const link = title?.querySelector("a[href]");
        if (link) link.href = edition.url.href;
        if (edition.title && title) (link || title).textContent = edition.title;
        body.replaceChildren(...edition.copy.cloneNode(true).childNodes);
        body.lang = edition.lang;
        if (standalone) {
            document.title = edition.tabTitle;
            const canonical = document.querySelector('link[rel="canonical"]');
            if (canonical && edition.canonical) canonical.href = edition.canonical;
        }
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
                [...candidate.querySelectorAll("a[href][hreflang]")].some(back =>
                    back.hreflang.toLowerCase() === nav.dataset.rzLang.toLowerCase() &&
                    samePage(new URL(back.getAttribute("href"), response.url), from)));
            const sourceBody = target?.closest(bodySelector);
            if (!sourceBody) {
                unavailable(nav);
                return;
            }

            const point = excerptPosition(body);
            const edition = snapshot(sourceBody, target, to, doc.title,
                doc.querySelector('link[rel="canonical"]')?.getAttribute("href"));
            if (standalone) {
                const current = activeHistoryId ?? ++nextId;
                historyEntries.set(current, { body, point, edition: snapshot(body, nav, from,
                    document.title, document.querySelector('link[rel="canonical"]')?.href) });
                history.replaceState({ ...history.state, [key]: current }, "");
                activeHistoryId = ++nextId;
                historyEntries.set(activeHistoryId, { body, point, edition });
                history.pushState({ [key]: activeHistoryId }, "", to);
            }
            show(body, edition, standalone);
            body.querySelector(marker + " a")?.focus({ preventScroll: true });
            restore(body, point);
        } catch (error) {
            if (request.signal.aborted || !nav.isConnected) return;
            if (standalone) location.assign(to);
            else unavailable(nav);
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
            if (activeHistoryId !== undefined) location.reload();
            return;
        }
        requests.get(entry.body)?.abort();
        const previous = historyEntries.get(activeHistoryId);
        if (previous) previous.point = excerptPosition(previous.body);
        activeHistoryId = id;
        show(entry.body, entry.edition, true);
        requestAnimationFrame(() => restore(entry.body, entry.point));
    });
})();
