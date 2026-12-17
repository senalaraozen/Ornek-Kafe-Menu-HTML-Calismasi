document.addEventListener("DOMContentLoaded", function () {
    const welcome = document.getElementById("welcome-screen");
    const loader = document.getElementById("loader");

    setTimeout(function () {
        if (welcome) {
            welcome.remove();
        }

        if (loader) {
            loader.remove();
        }
    }, 2000);

    document.querySelectorAll('.kayan-menu a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetElement = document.querySelector(this.getAttribute('href'));

            if (targetElement) {
                const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 100;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});const bolumler = document.querySelectorAll("section");
const menuLinkler = document.querySelectorAll(".kayan-menu a");

window.addEventListener("scroll", () => {
    let current = "";

    bolumler.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    menuLinkler.forEach((a) => {
        a.classList.remove("aktif");
        if (a.getAttribute("href") === "#" + current) {
            a.classList.add("aktif");
        }
    });
});
document.addEventListener("DOMContentLoaded", function () {
    const metin = "Bizi tercih ettiğiniz için teşekkür ederiz ✨";
    const hedef = document.getElementById("yazdir");

    let i = 0;

    function yaz() {
        if (i < metin.length) {
            hedef.textContent += metin.charAt(i);
            i++;
            setTimeout(yaz, 40); 
        }
    }

    yaz();
});const urunler = document.querySelectorAll(".urun");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("gorundu");
        }
    });
}, {
    threshold: 0.2
});

urunler.forEach((urun) => {
    observer.observe(urun);
});