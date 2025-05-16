document.addEventListener('DOMContentLoaded', () => {
    // Poker controls
    document.querySelectorAll('.bet-btn').forEach(button => {
        button.addEventListener('click', function() {
            const amount = this.dataset.amount;
            fetch('/bet', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({amount: amount})
            });
        });
    });

    // Ad rotation
    function rotateAds() {
        const banners = document.querySelectorAll('.ad-banner');
        banners.forEach(banner => {
            // Implement ad rotation logic
        });
    }
    setInterval(rotateAds, 30000);
});
