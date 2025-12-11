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
    initModal();
});

// 人物信息数据库
const thinkersData = {
    '伯里克利': {
        name: '伯里克利',
        period: '公元前495年 - 公元前429年',
        biography: '伯里克利是古希腊雅典的杰出政治家和将军，被誉为"雅典民主之父"。他在公元前461年至公元前429年期间掌握雅典的实际统治权，是雅典民主黄金时期的奠基人。在他的领导下，雅典民主制度得到最大程度的发展和完善。',
        thoughts: '伯里克利相信公民平等参与政治的重要性，他建立了公民大会的最高权威，推行公职薪给制度，使普通公民也能担任重要公职。他强调法治和理性，认为"我们的政治制度之所以被称为民主政治，是因为权力不掌握在少数人手中，而是掌握在全体人民手中"。',
        quote: '"我们的政治制度所以被称为民主政治，是因为权力不掌握在少数人手中，而是掌握在全体人民手中。"',
        books: [
            {
                title: '伯里克利演说集',
                cover: '伯里克利.webp',
                description: '记录了伯里克利在公民大会上的重要政治演说，体现了他对民主制度的理解和实践。',
                contribution: '这些演说展示了早期民主政治的思想和实践，为后世的民主理论提供了宝贵的历史经验。'
            },
            {
                title: '雅典民主制度文献',
                cover: '伯里克利.webp',
                description: '整理了雅典民主制度的相关文献，包括法律条文和政治制度设计。',
                contribution: '为现代民主制度的设计提供了历史参考和理论依据。'
            },
            {
                title: '伯里克利改革文献',
                cover: '伯里克利.webp',
                description: '记录了伯里克利推行的各项政治改革措施和制度创新。',
                contribution: '展示了如何通过制度创新完善民主制度，影响了后世政治改革。'
            }
        ],
        contribution: '伯里克利对自由民主的贡献在于他将雅典民主制度发展到了顶峰，建立了公民平等参与政治的基本原则，奠定了西方民主政治的理论基础，影响了后世无数的政治制度设计。'
    },
    '苏格拉底': {
        name: '苏格拉底',
        period: '公元前470年 - 公元前399年',
        biography: '苏格拉底是古希腊哲学家，被誉为"西方哲学之父"。他虽然出生于雅典的一个中产阶级家庭，但其思想却彻底改变了人类对智慧、道德和民主的理解。他通过"苏格拉底式问答法"启发人们思考，培养了众多杰出学生。',
        thoughts: '苏格拉底提出"认识你自己"的哲学命题，强调理性思考的重要性。他相信通过理性和辩论能够发现真理，倡导"知识即美德"的理念。在政治上，他主张公民应该通过理性思考来参与民主决策，而不是盲从多数。',
        quote: '"未经审视的生活不值得过。"',
        books: [
            {
                title: '申辩篇',
                cover: '申辩篇.webp',
                description: '苏格拉底在法庭上为自己辩护的著名演讲，展现了他对哲学和正义的坚持。',
                contribution: '这篇演讲确立了理性讨论在公共事务中的重要性，为民主对话奠定了哲学基础。'
            },
            {
                title: '理想国',
                cover: '理想国.webp',
                description: '柏拉图记录苏格拉底思想的对话录，探讨正义、理想政府和哲学家王。',
                contribution: '为现代民主政治理论提供了关于理想政治制度的思考框架。'
            },
            {
                title: '斐多篇',
                cover: '斐多篇.webp',
                description: '关于灵魂不朽的哲学对话录，苏格拉底临死前的哲学思考。',
                contribution: '探讨了真理追求和理性讨论的重要性，为民主的理性基础提供了哲学支撑。'
            }
        ],
        contribution: '苏格拉底为自由民主的贡献在于他确立了理性讨论和批判思维在民主决策中的重要地位，他的哲学思想为现代民主理论中的公民教育、理性参与等概念奠定了基础。'
    },
    '亚里士多德': {
        name: '亚里士多德',
        period: '公元前384年 - 公元前322年',
        biography: '亚里士多德是古希腊哲学家和科学家，被誉为"百科全书式的人物"。他是柏拉图的学生，后来成为亚历山大大帝的老师。他对政治学的研究开创了系统性的政治理论，对后世的政治思想产生了深远影响。',
        thoughts: '亚里士多德在《政治学》中系统分析了各种政治制度，认为民主政体应该以中产阶级为主体，以法律为准绳。他提出"人是政治的动物"，强调公民参与政治活动的重要性。同时，他也警告"多数的暴政"的危险，提倡建立权力制衡机制。',
        quote: '"人是政治的动物。"',
        books: [
            {
                title: '政治学',
                cover: '政治学.jpg',
                description: '系统分析各种政治制度的经典著作，探讨了理想政治组织的构成原则。',
                contribution: '为现代政治学和政治制度设计提供了理论基础，特别是关于权力制衡的思想。'
            },
            {
                title: '尼各马可伦理学',
                cover: '政治学.jpg',
                description: '探讨美德、正义和良好生活的伦理学著作，分析了公民道德的重要性。',
                contribution: '为民主社会中的公民教育和道德发展提供了哲学指导。'
            },
            {
                title: '诗学',
                cover: '政治学.jpg',
                description: '关于艺术、美学和文艺理论的重要著作，探讨了艺术的社会功能。',
                contribution: '为民主社会的文化发展和公民教育提供了理论支持。'
            }
        ],
        contribution: '亚里士多德对自由民主的贡献在于他首次系统地研究了各种政治制度，提出了民主政治的理想形式和可能的问题，为后世的政治学理论发展奠定了坚实基础。'
    },

    '孟德斯鸠': {
        name: '孟德斯鸠',
        period: '1689年 - 1755年',
        biography: '孟德斯鸠是法国启蒙思想家、法学家和哲学家，18世纪法国启蒙运动的代表人物之一。他以三权分立理论闻名于世，对现代民主制度的建立产生了深远影响。其代表作品《论法的精神》是政治哲学的经典之作。',
        thoughts: '孟德斯鸠最为人知的是他的三权分立理论，主张将国家权力分为立法权、行政权和司法权，三者相互制衡。他的理论基于对英国政治制度的观察，认为"绝对的权力导致绝对的腐败"，只有通过权力分立和制衡才能保护自由。',
        quote: '"一切有权力的人都容易滥用权力，这是万古不变的一条经验。"',
        books: [
            {
                title: '论法的精神',
                cover: '论法的精神.jpg',
                description: '三权分立理论的奠基之作，系统阐述了立法、行政、司法三权分立的思想。',
                contribution: '为现代民主国家的政治制度设计提供了理论基础，成为权力制衡的经典理论。'
            },
            {
                title: '波斯人信札',
                cover: '波斯人信札.jpg',
                description: '通过虚构的波斯人通信批判法国专制制度，展现了启蒙思想。',
                contribution: '以文学形式批判专制制度，为启蒙思想传播起到了重要作用。'
            },
            {
                title: '罗马盛衰原因论',
                cover: '罗马盛衰原因论.jpg',
                description: '分析古罗马兴衰的历史著作，从中总结政治制度的规律。',
                contribution: '为政治制度的历史比较研究提供了方法论，影响了后世政治学的发展。'
            }
        ],
        contribution: '孟德斯鸠对自由民主的贡献在于创立了三权分立的理论框架，这一理论成为现代民主国家政治制度的基石，为防止权力滥用、保护公民自由提供了重要的制度保障。'
    },
    '卢梭': {
        name: '卢梭',
        period: '1712年 - 1778年',
        biography: '卢梭是法国启蒙思想家、政治家和哲学家，其思想对法国大革命和现代民主理论产生了革命性影响。他的《社会契约论》提出了"人民主权"概念，成为现代民主理论的重要基础。他同时也是著名的教育家和文学家。',
        thoughts: '卢梭的核心思想是"人民主权论"，认为国家的权力来源于人民的授权。他提出"人生而自由，却处处在枷锁之中"的著名论断，批判不合理的社会制度。他的社会契约理论主张人民是权力的最终来源，政府只是人民的代表。',
        quote: '"人生而自由，却处处在枷锁之中。"',
        books: [
            {
                title: '社会契约论',
                cover: '社会契约论.jpg',
                description: '人民主权理论的经典阐述，提出了国家权力来源于人民同意的重要思想。',
                contribution: '为现代民主理论奠定了理论基础，影响了法国大革命和美国独立宣言。'
            },
            {
                title: '爱弥儿',
                cover: '社会契约论.jpg',
                description: '教育哲学的重要著作，探讨了自然教育和人的全面发展。',
                contribution: '为民主社会的公民教育提供了理论基础，强调人的全面发展。'
            },
            {
                title: '论人类不平等的起源',
                cover: '论人类不平等起源.jpg',
                description: '批判私有制和等级制度的政治哲学著作，分析了社会不平等的根源。',
                contribution: '为社会公正和平等理念的哲学基础，对后来的社会主义思想产生了深远影响。'
            }
        ],
        contribution: '卢梭对自由民主的贡献在于提出了"人民主权"这一核心概念，强调国家权力的合法性来源于人民的同意，这一思想成为现代民主制度的理论基石，直接影响了法国大革命和美国独立宣言。'
    },
    '伏尔泰': {
        name: '伏尔泰',
        period: '1694年 - 1778年',
        biography: '伏尔泰是法国启蒙思想家、哲学家、文学家，被誉为"欧洲的良心"。他是18世纪启蒙运动的领袖人物，以其犀利的文笔和深刻的哲学思想著称。他一生致力于批判专制制度，倡导思想自由和宗教宽容。',
        thoughts: '伏尔泰是思想自由的坚定倡导者，主张"我不同意你的观点，但我誓死捍卫你说话的权利"。他强烈批判专制主义和宗教迫害，倡导理性、科学和进步。他相信通过教育和启蒙，人类能够实现更自由、更理性的社会。',
        quote: '"我不同意你的观点，但我誓死捍卫你说话的权利。"',
        books: [
            {
                title: '哲学通信',
                cover: '哲学通信.jpg',
                description: '启蒙思想的重要传播著作，介绍了英国的宗教和政治制度。',
                contribution: '为启蒙思想的传播起到了重要作用，影响了整个欧洲的思想解放。'
            },
            {
                title: '老实人',
                cover: '老实人.jpg',
                description: '批判盲目乐观的哲学小说，以讽刺手法揭示社会的虚伪和不公。',
                contribution: '以文学形式传播启蒙思想，批判专制主义和宗教偏执。'
            },
            {
                title: '论宽容',
                cover: '论宽容.jpg',
                description: '探讨宗教宽容的重要性，批判宗教迫害和思想专制。',
                contribution: '为宗教宽容和思想自由提供了理论基础，影响了现代民主社会的多元文化政策。'
            }
        ],
        contribution: '伏尔泰对自由民主的贡献在于他确立了言论自由作为民主制度的基石，他的思想为后来的新闻自由、出版自由等基本民主权利提供了理论基础，至今仍是民主社会的重要原则。'
    },
    '富兰克林·罗斯福': {
        name: '富兰克林·D·罗斯福',
        period: '1882年 - 1945年',
        biography: '富兰克林·德拉诺·罗斯福是美国第32任总统，是美国历史上唯一连任超过两届的总统。他带领美国度过了大萧条和第二次世界大战，是现代美国民主制度的重要塑造者。他的"四大自由"理念影响了整个世界。',
        thoughts: '罗斯福提出了著名的"四大自由"：言论自由、信仰自由、免于匮乏的自由、免于恐惧的自由。他相信政府有责任保护公民的基本权利和福祉，提出了"新政"理念，强调政府应该在经济发展中发挥积极作用。他的民主理念更加关注社会公正和公民福利。',
        quote: '"四大自由：言论自由、信仰自由、免于匮乏的自由、免于恐惧的自由。"',
        books: [
            {
                title: '炉边谈话',
                cover: '炉边谈话.jpg',
                description: '罗斯福的重要政治演讲集，体现了他对民主和公民权利的理解。',
                contribution: '通过亲切的对话形式向民众传播民主理念，增强了公民的民主意识。'
            },
            {
                title: '新政演讲集',
                cover: '炉边谈话.jpg',
                description: '经济政策阐述的演讲集，提出了政府干预经济的新理念。',
                contribution: '为政府角色的重新定义奠定了基础，影响了现代福利民主制度。'
            },
            {
                title: '反法西斯战争文献',
                cover: '炉边谈话.jpg',
                description: '二战期间的重要演讲和文件，展现了民主阵营的团结和决心。',
                contribution: '为民主制度的国际合作和反法西斯战争提供了精神支撑。'
            }
        ],
        contribution: '罗斯福对自由民主的贡献在于扩展了民主的内涵，将社会公正和公民福利纳入民主范畴，通过新政改革强化了政府在保护公民权利方面的作用，为现代福利民主制奠定了基础。'
    },
    '温斯顿·丘吉尔': {
        name: '温斯顿·丘吉尔',
        period: '1874年 - 1965年',
        biography: '温斯顿·伦纳德·斯宾塞·丘吉尔是英国政治家、历史学家、画家、演说家、作家记者，两度出任英国首相。他在第二次世界大战中领导英国抵抗纳粹德国，是同盟国的重要领导人之一。他的演讲激励了无数人为自由而战。',
        thoughts: '丘吉尔是民主制度的坚定捍卫者，他提出了"民主是最坏的政府形式，除了其他所有已经被尝试过的政府形式之外"的著名论断。他相信自由的价值，认为"为了维护自由，即使付出巨大代价也是值得的"。他的民主理念强调个人自由和法治的重要性。',
        quote: '"民主是最坏的政府形式，除了其他所有已经被尝试过的政府形式之外。"',
        books: [
            {
                title: '第二次世界大战回忆录',
                cover: '第二次世界大战回忆录.jpg',
                description: '关于二战的详细记录，展现了民主阵营的奋斗历程。',
                contribution: '记录了民主制度的珍贵历史经验，为后世提供了宝贵的史料和教训。'
            },
            {
                title: '英语民族史',
                cover: '英语民族史.jpg',
                description: '探讨英语民族的文化传统和民主发展历程。',
                contribution: '为民主制度的文化根源提供了历史解读，增强了民主的文明认同。'
            },
            {
                title: '不需要的战争',
                cover: '不需要的战争.jpg',
                description: '对二战前政治形势的反思，分析了战争的根源。',
                contribution: '为国际政治中的民主治理提供了历史教训，影响了战后国际秩序的建立。'
            }
        ],
        contribution: '丘吉尔对自由民主的贡献在于他在二战期间坚定地维护了民主制度，为反法西斯战争做出了巨大贡献，确保了西方民主文明的延续。他的思想和实践为战后国际民主秩序的建立奠定了基础。'
    },
    '圣雄甘地': {
        name: '莫罕达斯·卡拉姆昌德·甘地',
        period: '1869年 - 1948年',
        biography: '莫罕达斯·卡拉姆昌德·甘地，尊称"圣雄甘地"，是印度民族解放运动的领导人、印度共和国的奠基人之一。他创立了"非暴力不合作"理论，通过和平手段争取民族独立，成为20世纪最具影响力的政治人物之一。',
        thoughts: '甘地的核心理念是"非暴力不合作"，他相信通过非暴力手段可以实现正义和变革。他的民主思想强调人民的觉醒和参与，认为真正的民主需要每个公民的道德觉醒和主动参与。他倡导简朴生活，认为物质的简单有助于精神的自由。',
        quote: '"你必须成为你希望在世界上看到的改变。"',
        books: [
            {
                title: '非暴力抵抗',
                cover: '非暴力抵抗.jpg',
                description: '非暴力理论的经典阐述，详细论述了非暴力运动的策略和方法。',
                contribution: '为和平民主变革提供了理论基础，影响了全世界的民权运动。'
            },
            {
                title: '自传：我的真理经历',
                cover: '甘地自传.webp',
                description: '甘地的自传，记录了他思想发展和政治实践的历程。',
                contribution: '展现了民主领袖的人格魅力和道德品格，为民主政治人物树立了典范。'
            },
            {
                title: '印度自治',
                cover: '印度自治.jpg',
                description: '关于印度自治的政治理论著作，提出了民主独立的策略。',
                contribution: '为殖民地人民的民主斗争提供了理论指导和实践模式，影响了去殖民化运动。'
            }
        ],
        contribution: '甘地对自由民主的贡献在于他展示了非暴力民主运动的可能性，为殖民地人民的民主斗争提供了新模式。他的理念影响了全世界的民权运动，为和平民主变革提供了重要的理论和实践指导。'
    }
};

// 模态框功能
function initModal() {
    const modal = document.getElementById('thinkerModal');
    const modalContent = document.querySelector('.modal-content');
    const closeBtn = document.querySelector('.close');
    const modalImage = document.getElementById('modalImage');
    const modalName = document.getElementById('modalName');
    const modalPeriod = document.getElementById('modalPeriod');
    const modalBiography = document.getElementById('modalBiography');
    const modalThoughts = document.getElementById('modalThoughts');
    const modalQuote = document.getElementById('modalQuote');
    const modalContribution = document.getElementById('modalContribution');


    // 为所有人物图片添加点击事件
    const thinkerImages = document.querySelectorAll('.thinker-img');
    thinkerImages.forEach(img => {
        img.addEventListener('click', function() {
            const thinkerName = this.alt;
            const thinkerData = thinkersData[thinkerName];
            
            if (thinkerData) {
                modalImage.src = this.src;
                modalImage.alt = thinkerName;
                modalName.textContent = thinkerData.name;
                modalPeriod.textContent = thinkerData.period;
                modalBiography.textContent = thinkerData.biography;
                modalThoughts.textContent = thinkerData.thoughts;
                modalQuote.textContent = thinkerData.quote;
                modalContribution.textContent = thinkerData.contribution;
                
                // 处理书籍显示
                const modalBooks = document.getElementById('modalBooks');
                modalBooks.innerHTML = '';

                if (thinkerData.books && thinkerData.books.length > 0) {
                    thinkerData.books.forEach((book, index) => {
                        const bookElement = document.createElement('div');
                        bookElement.className = 'book-item';
                        bookElement.style.animationDelay = `${index * 0.1}s`;
        
                        // 检查图片是否存在，不存在则使用占位符
                        const img = new Image();
                        img.onerror = function() {
                            // 图片加载失败，使用默认图标
                            bookElement.innerHTML = `
                              <div style="width: 100%; height: 180px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                                         border-radius: 8px; margin-bottom: 1rem; display: flex; align-items: center; justify-content: center;">
                                   <span style="font-size: 3rem; color: white;">📚</span>
                             </div>
                             <div class="book-title">${book.title}</div>
                             <div class="book-description">${book.description}</div>
                             <div class="book-contribution">${book.contribution}</div>
                         `;
                     };
        
                    img.onload = function() {
            // 图片加载成功
            bookElement.innerHTML = `
                <img src="${book.cover}" alt="${book.title}" class="book-cover">
                <div class="book-title">${book.title}</div>
                <div class="book-description">${book.description}</div>
                <div class="book-contribution">${book.contribution}</div>
            `;
        };
        
        img.src = book.cover;
        modalBooks.appendChild(bookElement);
    });
} else {
    modalBooks.innerHTML = '<p class="no-books">暂无著作信息</p>';
}
                
                // 重置动画
                modalContent.style.animation = 'none';
                modal.style.animation = 'none';
                
                // 显示模态框
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden'; // 防止背景滚动
                
                // 重新触发动画
                setTimeout(() => {
                    modal.style.animation = 'modalFadeIn 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                    modalContent.style.animation = 'modalSlideIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                }, 10);
                
                // 延迟显示内容动画
                setTimeout(() => {
                    const modalSections = document.querySelectorAll('.modal-section');
                    modalSections.forEach((section, index) => {
                        section.style.animation = 'none';
                        setTimeout(() => {
                            section.style.animation = `contentSlideIn 0.5s ease ${index * 0.1}s both`;
                        }, index * 100);
                    });
                    
                    // 书籍动画
                    const bookItems = document.querySelectorAll('.book-item');
                    bookItems.forEach((book, index) => {
                        setTimeout(() => {
                            book.style.animation = `contentSlideIn 0.5s ease ${index * 0.1}s both`;
                        }, index * 100);
                    });
                }, 300);
            }
        });
    });

    // 关闭模态框事件
    function closeModal() {
        modal.style.animation = 'modalFadeOut 0.3s ease forwards';
        modalContent.style.animation = 'modalFadeOut 0.3s ease forwards';
        
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // 恢复滚动
        }, 300);
    }

    closeBtn.addEventListener('click', closeModal);
    
    // 点击模态框背景关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // ESC键关闭模态框
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}

console.log('自由与民主页面已加载完成！🗽✨');
