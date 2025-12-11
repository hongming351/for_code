// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initNavigation();
    initScrollAnimations();
    initCarousel();
    initProgressBars();
    initMobileMenu();
    initSmoothScrolling();
    initParallaxEffect();
});

// 导航功能
function initNavigation() {
    const nav = document.querySelector('.main-nav');
    const navHeight = nav.offsetHeight;
    
    // 滚动时改变导航栏样式
    window.addEventListener('scroll', function() {
        if (window.scrollY > navHeight) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
    
    // 高亮当前部分的导航链接
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 50;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// 移动端菜单
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // 点击菜单项时关闭菜单
        navMenu.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }
}

// 滚动动画
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // 为需要动画的元素添加观察
    const animateElements = document.querySelectorAll('.card, .timeline-item, .value-card, .carousel-slide');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// 历史轮播图
function initCarousel() {
    const track = document.querySelector('.carousel-track');
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    
    if (!track || slides.length === 0) return;
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    // 更新轮播图位置
    function updateCarousel() {
        const translateX = -currentSlide * 100;
        track.style.transform = `translateX(${translateX}%)`;
        
        // 更新指示点
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }
    
    // 下一张
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }
    
    // 上一张
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    // 绑定事件
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    
    // 绑定指示点
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            updateCarousel();
        });
    });
    
    // 自动轮播
    setInterval(nextSlide, 5000);
}

// 进度条动画
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const progressObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const percent = progressBar.getAttribute('data-percent');
                
                setTimeout(() => {
                    progressBar.style.width = percent + '%';
                }, 500);
                
                progressObserver.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
}

// 平滑滚动
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const navHeight = document.querySelector('.main-nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 视差效果
function initParallaxEffect() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-section');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// 滚动指示器
function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const firstSection = document.querySelector('.content-section');
            if (firstSection) {
                firstSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    }
}

// 添加一些实用的工具函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 防抖滚动事件
const debouncedScroll = debounce(function() {
    // 滚动相关的性能敏感操作
}, 10);

window.addEventListener('scroll', debouncedScroll);

// 添加页面加载动画
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // 添加一些随机的小动画
    setTimeout(() => {
        const icons = document.querySelectorAll('.icon');
        icons.forEach((icon, index) => {
            setTimeout(() => {
                icon.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    icon.style.transform = 'scale(1)';
                }, 200);
            }, index * 100);
        });
    }, 1000);
});

// 添加键盘导航支持
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const carousel = document.querySelector('.carousel-container');
        if (carousel && carousel.offsetParent !== null) { // 检查轮播图是否可见
            const event = new Event('click');
            
            if (e.key === 'ArrowLeft') {
                const prevBtn = document.querySelector('.carousel-btn.prev');
                if (prevBtn) prevBtn.dispatchEvent(event);
            } else {
                const nextBtn = document.querySelector('.carousel-btn.next');
                if (nextBtn) nextBtn.dispatchEvent(event);
            }
        }
    }
});

// 添加触摸支持（移动端滑动）
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        const carousel = document.querySelector('.carousel-container');
        if (carousel && carousel.offsetParent !== null) {
            if (diff > 0) {
                // 向左滑动 - 下一张
                const nextBtn = document.querySelector('.carousel-btn.next');
                if (nextBtn) nextBtn.click();
            } else {
                // 向右滑动 - 上一张
                const prevBtn = document.querySelector('.carousel-btn.prev');
                if (prevBtn) prevBtn.click();
            }
        }
    }
}

// 添加一些CSS类到样式表中
const style = document.createElement('style');
style.textContent = `
    .main-nav.scrolled {
        background: rgba(255, 255, 255, 0.98);
        box-shadow: 0 2px 20px rgba(0,0,0,0.15);
    }
    
    .nav-menu a.active {
        color: #667eea;
    }
    
    .nav-menu a.active::after {
        width: 100%;
    }
    
    .nav-toggle.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .nav-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .nav-toggle.active span:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            top: 70px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 70px);
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(10px);
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            padding-top: 2rem;
            transition: left 0.3s ease;
        }
        
        .nav-menu.active {
            left: 0;
        }
        
        .nav-menu li {
            margin: 1rem 0;
        }
        
        .nav-menu a {
            font-size: 1.2rem;
        }
    }
    
    .loaded .hero-title {
        animation: fadeInUp 1s ease-out;
    }
    
    .loaded .hero-subtitle {
        animation: fadeInUp 1s ease-out 0.2s both;
    }
    
    .loaded .hero-icons {
        animation: fadeInUp 1s ease-out 0.4s both;
    }
`;

document.head.appendChild(style);

// 添加一些有趣的交互效果
document.addEventListener('mousemove', function(e) {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    // 为卡片添加跟随鼠标的倾斜效果
    const cards = document.querySelectorAll('.card, .value-card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardX = rect.left + rect.width / 2;
        const cardY = rect.top + rect.height / 2;

        const deltaX = (mouseX - cardX) / 30;
        const deltaY = (mouseY - cardY) / 30;

        if (Math.abs(deltaX) < 10 && Math.abs(deltaY) < 10) {
            card.style.transform = `perspective(1000px) rotateX(${-deltaY}deg) rotateY(${deltaX}deg) translateZ(10px)`;
        }
    });
});

// 鼠标离开时重置卡片变换
document.addEventListener('mouseleave', function() {
    const cards = document.querySelectorAll('.card, .value-card');
    cards.forEach(card => {
        card.style.transform = '';
    });
});

// 返回顶部按钮功能
function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');

    if (backToTopBtn) {
        // 显示/隐藏按钮
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        // 点击返回顶部
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// 初始化滚动指示器
function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');

    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const firstSection = document.querySelector('.content-section');
            if (firstSection) {
                firstSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    }
}

// 添加图片加载错误处理
function initImageErrorHandling() {
    const images = document.querySelectorAll('img');

    images.forEach(img => {
        img.addEventListener('error', function() {
            console.warn(`Image failed to load: ${this.src}`);
            // 可以添加占位图或其他处理
            this.style.display = 'none';
        });
    });
}

// 添加平滑的页面加载动画
function initPageLoadAnimation() {
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');

        // 添加一些随机的小动画
        setTimeout(() => {
            const icons = document.querySelectorAll('.icon');
            icons.forEach((icon, index) => {
                setTimeout(() => {
                    icon.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        icon.style.transform = 'scale(1)';
                    }, 200);
                }, index * 100);
            });
        }, 1000);
    });
}

// 更新初始化函数
function initAllFunctions() {
    initNavigation();
    initScrollAnimations();
    initCarousel();
    initProgressBars();
    initMobileMenu();
    initSmoothScrolling();
    initParallaxEffect();
    initBackToTop();
    initScrollIndicator();
    initImageErrorHandling();
    initPageLoadAnimation();
}

// 更新DOM加载完成后的调用
document.addEventListener('DOMContentLoaded', function() {
    initAllFunctions();
});

console.log('自由与民主页面已加载完成！🗽✨');
