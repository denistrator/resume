(() => {
    const status = document.querySelector('.copy-contact-status');
    let statusTimeout;

    document.querySelectorAll('.copy-contact-btn').forEach((button) => {
        if (!navigator.clipboard?.writeText) {
            button.hidden = true;
            return;
        }

        let feedbackTimeout;
        button.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(button.dataset.copyValue);
            } catch {
                return;
            }

            button.classList.add('copied');
            clearTimeout(feedbackTimeout);
            feedbackTimeout = setTimeout(() => button.classList.remove('copied'), 2000);

            status.textContent = button.dataset.copySuccess;
            clearTimeout(statusTimeout);
            statusTimeout = setTimeout(() => {
                status.textContent = '';
            }, 2000);
        });
    });
})();
