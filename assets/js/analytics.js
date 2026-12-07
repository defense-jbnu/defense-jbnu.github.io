(() => {
    // Measure the live website only; Live Server and local previews stay excluded.
    if (window.location.protocol !== 'https:' ||
        window.location.hostname !== 'defense.jbnu.ac.kr' ||
        window.siteAnalyticsInitialized) {
        return;
    }

    window.siteAnalyticsInitialized = true;

    const measurementId = 'G-RCPCVXE5SP';
    const postElement = document.querySelector('#news-post, #column-post, #notice-post');
    const pathParts = window.location.pathname.split('/').filter(Boolean);
    const contentGroup = postElement
        ? postElement.id.replace('-post', '')
        : pathParts[0] === 'pages' ? pathParts[1] : pathParts[0] === 'sitemap.html' ? 'sitemap' : 'home';

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
        window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());

    const googleTag = document.createElement('script');
    googleTag.async = true;
    googleTag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(googleTag);

    let configured = false;
    let postObserver;

    function configurePage() {
        if (configured) {
            return;
        }

        // Detail pages load JSON asynchronously and update their title after rendering.
        if (postElement && !postElement.querySelector('.community-post-header h3')) {
            return;
        }

        configured = true;
        postObserver?.disconnect();

        // A single config sends the initial page_view. Keep the full post query URL.
        window.gtag('config', measurementId, {
            page_title: document.title,
            content_group: contentGroup
        });
    }

    if (postElement) {
        postObserver = new MutationObserver(configurePage);
        postObserver.observe(postElement, { childList: true, subtree: true });
    }

    configurePage();
})();
