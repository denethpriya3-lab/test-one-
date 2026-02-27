document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Add To Cart Simulation
    const cartBtns = document.querySelectorAll('.add-to-cart-btn');
    if (cartBtns.length > 0) {
        cartBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const btnText = btn.innerText;
                btn.innerText = "ADDED TO CART!";
                btn.style.backgroundColor = "#d900ff";
                btn.style.color = "#fff";
                btn.style.borderColor = "#d900ff";
                btn.style.boxShadow = "0 0 20px #d900ff";

                setTimeout(() => {
                    btn.innerText = btnText;
                    btn.style = ""; // Reset inline styles
                }, 2000);
            });
        });
    }
});
