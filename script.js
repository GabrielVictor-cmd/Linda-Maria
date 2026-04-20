// Menu Hambúrguer
const hamburger = document.getElementById('hamburger');
const navList = document.querySelector('.nav-list');

hamburger.addEventListener('click', () => {
    navList.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Filtros de Produtos (apenas se na página produtos)
if (document.getElementById('categoria')) {
    const categoriaSelect = document.getElementById('categoria');
    const precoSelect = document.getElementById('preco');
    const produtos = document.querySelectorAll('.produto');

    function filtrarProdutos() {
        const categoria = categoriaSelect.value;
        const preco = precoSelect.value;

        produtos.forEach(produto => {
            const cat = produto.dataset.categoria;
            const prc = produto.dataset.preco;

            let mostrar = true;

            if (categoria !== 'todos' && cat !== categoria) {
                mostrar = false;
            }

            if (preco !== 'todos' && prc !== preco) {
                mostrar = false;
            }

            if (mostrar) {
                produto.style.display = 'block';
                produto.style.animation = 'fadeInUp 0.6s ease-out';
            } else {
                produto.style.display = 'none';
            }
        });
    }

    categoriaSelect.addEventListener('change', filtrarProdutos);
    precoSelect.addEventListener('change', filtrarProdutos);
}

// Botões Favoritos
document.querySelectorAll('.btn-favorite').forEach(btn => {
    btn.addEventListener('click', function() {
        this.classList.toggle('favorited');
        const icon = this.querySelector('i');
        if (this.classList.contains('favorited')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            this.style.background = '#e91e63';
            this.style.color = '#fff';
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            this.style.background = 'rgba(233, 30, 99, 0.1)';
            this.style.color = '#e91e63';
        }
    });
});

// Navegação suave (scroll)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animações suaves ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, observerOptions);

document.querySelectorAll('.destaque-item, .avaliacao, .produto, .sobre-text, .contato-info').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
});

// Animação do banner
window.addEventListener('load', () => {
    const bannerContent = document.querySelector('.banner-content');
    if (bannerContent) {
        bannerContent.style.opacity = '0';
        bannerContent.style.transform = 'translateY(50px)';
        setTimeout(() => {
            bannerContent.style.transition = 'opacity 1.2s ease-out, transform 1.2s ease-out';
            bannerContent.style.opacity = '1';
            bannerContent.style.transform = 'translateY(0)';
        }, 300);
    }
});

// Efeito parallax suave no banner
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const banner = document.querySelector('.banner');
    if (banner) {
        banner.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
    }
});

// Loading animation
document.body.style.opacity = '0';
window.addEventListener('load', () => {
    document.body.style.transition = 'opacity 0.5s ease-in';
    document.body.style.opacity = '1';
});