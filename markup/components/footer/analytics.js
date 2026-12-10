(() => {
    const productionPages = ['https://denistrator.github.io/resume/', 'https://resume-56q.pages.dev/'];
    const pageLocation = location.origin + location.pathname;
    if (!productionPages.includes(pageLocation)) {
        return;
    }

    const measurementId = 'G-7HDVKL7QQL';

    function loadAnalytics() {
        window.dataLayer ??= [];

        function gtag() {
            // biome-ignore lint/complexity/noArguments: The Google tag dispatches commands from arguments objects.
            window.dataLayer.push(arguments);
        }

        gtag('js', new Date());
        gtag('config', measurementId, {
            page_location: pageLocation,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
        });

        const tag = document.createElement('script');
        tag.async = true;
        tag.referrerPolicy = 'no-referrer';
        tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
        document.head.append(tag);
    }

    function queueAnalytics() {
        if (typeof window.requestIdleCallback === 'function') {
            window.requestIdleCallback(loadAnalytics);
        } else {
            window.setTimeout(loadAnalytics, 1000);
        }
    }

    if (document.readyState === 'complete') {
        queueAnalytics();
    } else {
        window.addEventListener('load', queueAnalytics, { once: true });
    }
})();
