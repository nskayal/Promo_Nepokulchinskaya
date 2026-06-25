const animatedElements = document.querySelectorAll(
    '.hidden, .feature-card'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }

    });
});

animatedElements.forEach(element => {
    observer.observe(element);
});


const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);

        let current = 0;
        const increment = target / 100;

        const updateCounter = () => {

            current += increment;

            if (current < target) {

                if (target === 4.9) {
                    counter.textContent = current.toFixed(1);
                } else {
                    counter.textContent = Math.floor(current).toLocaleString('ru-RU');
                }

                requestAnimationFrame(updateCounter);

            } else {

                if (target === 50000) {
                    counter.textContent = '50 000+';
                }

                else if (target === 4.9) {
                    counter.textContent = '4.9';
                }

                else if (target === 38) {
                    counter.textContent = '38%';
                }

                else if (target === 2000000) {
                    counter.textContent = '2 млн';
                }

            }
        };

        updateCounter();

        counterObserver.unobserve(counter);

    });
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});