var header = document.getElementById('stickyHeader');
var hero = document.getElementById('hero');
var hamburger = document.getElementById('hamburger');
var mobileNav = document.getElementById('mobNav');
var mainWrap = document.getElementById('mainImgWrap');
var zoomPanel = document.getElementById('zoomPanel');
var zoomImg = document.getElementById('zoomImg');
var zoomLens = document.getElementById('zoomLens');
var zoomCaption = document.getElementById('zoomCaption');
var slides = Array.from(document.querySelectorAll('.c-slide'));
var thumbs = Array.from(document.querySelectorAll('.thumb'));
var prevBtn = document.getElementById('caroPrev');
var nextBtn = document.getElementById('caroNext');

var currentSlide = 0;
var stickyTicking = false;

function updateStickyHeader() {
    if (!header) {
        stickyTicking = false;
        return;
    }

    var threshold = hero
        ? hero.offsetTop + hero.offsetHeight * 0.75
        : window.innerHeight;

    header.classList.toggle('visible', window.scrollY > threshold);
    stickyTicking = false;
}

window.addEventListener('scroll', function() {
    if (!stickyTicking) {
        stickyTicking = true;
        requestAnimationFrame(updateStickyHeader);
    }
}, { passive: true });

updateStickyHeader();

if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function() {
        var isOpen = mobileNav.classList.toggle('open');
        hamburger.classList.toggle('open', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    document.querySelectorAll('.mob-link').forEach(function(link) {
        link.addEventListener('click', function() {
            mobileNav.classList.remove('open');
            hamburger.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

function updateZoomContent() {
    if (!zoomImg || !slides.length) {
        return;
    }

    var activeImage = slides[currentSlide].querySelector('img');
    if (!activeImage) {
        return;
    }

    zoomImg.src = activeImage.src;
    zoomImg.alt = activeImage.alt;

    if (zoomCaption) {
        zoomCaption.textContent = 'Image ' + (currentSlide + 1) + ' of ' + slides.length;
    }
}

function goToSlide(index) {
    if (!slides.length || !thumbs.length) {
        return;
    }

    slides[currentSlide].classList.remove('active');
    thumbs[currentSlide].classList.remove('active');

    currentSlide = ((index % slides.length) + slides.length) % slides.length;

    slides[currentSlide].classList.add('active');
    thumbs[currentSlide].classList.add('active');
    updateZoomContent();

    thumbs[currentSlide].scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
        behavior: 'smooth'
    });
}

if (prevBtn) {
    prevBtn.addEventListener('click', function() {
        goToSlide(currentSlide - 1);
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', function() {
        goToSlide(currentSlide + 1);
    });
}

thumbs.forEach(function(thumb) {
    thumb.addEventListener('click', function() {
        goToSlide(parseInt(thumb.dataset.idx, 10));
    });

    thumb.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            goToSlide(parseInt(thumb.dataset.idx, 10));
        }
    });
});

if (mainWrap) {
    mainWrap.setAttribute('tabindex', '0');

    mainWrap.addEventListener('keydown', function(event) {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            goToSlide(currentSlide - 1);
        }

        if (event.key === 'ArrowRight') {
            event.preventDefault();
            goToSlide(currentSlide + 1);
        }
    });

    if (zoomPanel && zoomImg) {
        mainWrap.addEventListener('mouseenter', function() {
            zoomPanel.classList.add('show');
            zoomPanel.setAttribute('aria-hidden', 'false');
            if (zoomLens) {
                zoomLens.style.display = 'block';
            }
        });

        mainWrap.addEventListener('mouseleave', function() {
            zoomPanel.classList.remove('show');
            zoomPanel.setAttribute('aria-hidden', 'true');
            if (zoomLens) {
                zoomLens.style.display = 'none';
            }
        });

        mainWrap.addEventListener('mousemove', function(event) {
            var rect = mainWrap.getBoundingClientRect();
            var relativeX = Math.max(0, Math.min(event.clientX - rect.left, rect.width));
            var relativeY = Math.max(0, Math.min(event.clientY - rect.top, rect.height));
            var xPercent = rect.width ? relativeX / rect.width : 0;
            var yPercent = rect.height ? relativeY / rect.height : 0;

            zoomImg.style.transform =
                'translate(-' + (xPercent * 50) + '%, -' + (yPercent * 50) + '%) scale(2)';

            if (zoomLens) {
                var lensHalfWidth = zoomLens.offsetWidth / 2;
                var lensHalfHeight = zoomLens.offsetHeight / 2;
                zoomLens.style.left = Math.max(0, Math.min(relativeX - lensHalfWidth, rect.width - zoomLens.offsetWidth)) + 'px';
                zoomLens.style.top = Math.max(0, Math.min(relativeY - lensHalfHeight, rect.height - zoomLens.offsetHeight)) + 'px';
            }
        });
    }
}

window.setSlide = goToSlide;

function toggleFaq(button) {
    var answer = button.nextElementSibling;
    var isOpen = answer && answer.classList.contains('open');

    document.querySelectorAll('.faq-a').forEach(function(item) {
        item.classList.remove('open');
    });

    document.querySelectorAll('.faq-q').forEach(function(item) {
        item.classList.remove('open');
    });

    if (!isOpen && answer) {
        answer.classList.add('open');
        button.classList.add('open');
    }
}

window.toggleFaq = toggleFaq;

var appsTrack = document.getElementById('appsTrack');
var appPrev = document.getElementById('appPrev');
var appNext = document.getElementById('appNext');

if (appsTrack) {
    var appCards = appsTrack.querySelectorAll('.app-card');
    var visibleCards = 4;
    var currentAppIndex = 0;
    var isDraggingApps = false;
    var dragStartX = 0;
    var dragStartIndex = 0;

    function getAppCardWidth() {
        return appsTrack.offsetWidth / visibleCards + 20;
    }

    function updateAppsCarousel() {
        appsTrack.style.transform = 'translateX(-' + (currentAppIndex * getAppCardWidth()) + 'px)';
    }

    if (appPrev) {
        appPrev.addEventListener('click', function() {
            if (currentAppIndex > 0) {
                currentAppIndex--;
                updateAppsCarousel();
            }
        });
    }

    if (appNext) {
        appNext.addEventListener('click', function() {
            if (currentAppIndex < appCards.length - visibleCards) {
                currentAppIndex++;
                updateAppsCarousel();
            }
        });
    }

    appsTrack.addEventListener('pointerdown', function(event) {
        isDraggingApps = true;
        dragStartX = event.clientX;
        dragStartIndex = currentAppIndex;
        appsTrack.style.transition = 'none';
        appsTrack.setPointerCapture(event.pointerId);
    });

    appsTrack.addEventListener('pointermove', function(event) {
        if (!isDraggingApps) {
            return;
        }

        var delta = Math.round((dragStartX - event.clientX) / getAppCardWidth());
        var nextIndex = Math.max(0, Math.min(dragStartIndex + delta, appCards.length - visibleCards));
        appsTrack.style.transform = 'translateX(-' + (nextIndex * getAppCardWidth()) + 'px)';
    });

    function endAppsDrag() {
        if (!isDraggingApps) {
            return;
        }

        isDraggingApps = false;
        appsTrack.style.transition = '';

        var currentOffset = parseFloat(appsTrack.style.transform.replace('translateX(', '').replace('px)', '')) || 0;
        currentAppIndex = Math.round(Math.abs(currentOffset) / getAppCardWidth());
        currentAppIndex = Math.max(0, Math.min(currentAppIndex, appCards.length - visibleCards));
        updateAppsCarousel();
    }

    appsTrack.addEventListener('pointerup', endAppsDrag);
    appsTrack.addEventListener('pointercancel', endAppsDrag);
    window.addEventListener('resize', updateAppsCarousel);
}

var processData = [
    {
        title: 'High-Grade Raw Material Selection',
        desc: 'Production starts with carefully selected PE100 raw material so the finished pipe has the strength, consistency, and service life expected on site.',
        points: ['PE100 grade input material', 'Checked for batch consistency'],
        img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80'
    },
    {
        title: 'Precision Extrusion Process',
        desc: 'The material is melted and pushed through a die under controlled conditions to form a smooth, even pipe profile.',
        points: ['Temperature-controlled extrusion zones', 'Stable and uniform material flow'],
        img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80'
    },
    {
        title: 'Controlled Cooling System',
        desc: 'After extrusion, the pipe is cooled in stages so it keeps its shape properly and settles without unnecessary internal stress.',
        points: ['Even cooling across the line', 'Multiple controlled cooling stages'],
        img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=80'
    },
    {
        title: 'Accurate Sizing & Calibration',
        desc: 'Sizing and calibration help the pipe stay within the required diameter and wall-thickness tolerances before it moves ahead.',
        points: ['Diameter checks during production', 'Adjustment feedback for consistency'],
        img: 'https://images.unsplash.com/photo-1565118531796-763e5082d113?w=600&q=80'
    },
    {
        title: 'Rigorous Quality Control',
        desc: 'Each batch goes through inspection and testing so only pipes that meet the required standards move forward for dispatch.',
        points: ['Pressure and dimensional checks', 'Routine visual inspection'],
        img: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80'
    },
    {
        title: 'Permanent Marking & Traceability',
        desc: 'The pipe is marked with the details teams usually need later, including size, rating, date, and batch reference.',
        points: ['Standard production markings', 'Easy batch traceability'],
        img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80'
    },
    {
        title: 'Precision Cutting to Length',
        desc: 'Pipes are cut to the required lengths with clean ends so they are easier to handle, transport, and prepare for installation.',
        points: ['Length measured before cutting', 'Clean and square pipe ends'],
        img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80'
    },
    {
        title: 'Safe Packaging & Dispatch',
        desc: 'Before leaving the plant, finished pipes are bundled and labelled for safer transport and easier identification at delivery.',
        points: ['Protected bundling for transit', 'Clear labels for dispatch and handling'],
        img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=80'
    }
];

var processTabs = document.getElementById('processTabs');
var processPrev = document.getElementById('procPrev');
var processNext = document.getElementById('procNext');
var processTitle = document.getElementById('procTitle');
var processDesc = document.getElementById('procDesc');
var processPoints = document.getElementById('procPoints');
var processImg = document.getElementById('procImg');
var currentProcessStep = 0;

function syncProcessTabs() {
    document.querySelectorAll('.p-tab').forEach(function(tab, index) {
        tab.classList.toggle('active', index === currentProcessStep);
    });
}

function updateProcess() {
    if (!processTitle || !processDesc || !processPoints || !processImg) {
        return;
    }

    var step = processData[currentProcessStep];
    processTitle.textContent = step.title;
    processDesc.textContent = step.desc;
    processPoints.innerHTML = '';

    step.points.forEach(function(point) {
        processPoints.insertAdjacentHTML('beforeend', '<li><span class="p-dot"></span>' + point + '</li>');
    });

    processImg.style.opacity = '0';
    setTimeout(function() {
        processImg.src = step.img;
        processImg.alt = step.title;
        processImg.style.opacity = '1';
    }, 220);
}

if (processImg) {
    processImg.style.transition = 'opacity .22s ease';
}

if (processTabs) {
    processTabs.addEventListener('click', function(event) {
        var tab = event.target.closest('.p-tab');
        if (!tab) {
            return;
        }

        currentProcessStep = parseInt(tab.dataset.step, 10);
        syncProcessTabs();
        updateProcess();
    });
}

if (processPrev) {
    processPrev.addEventListener('click', function() {
        if (currentProcessStep > 0) {
            currentProcessStep--;
            syncProcessTabs();
            updateProcess();
        }
    });
}

if (processNext) {
    processNext.addEventListener('click', function() {
        if (currentProcessStep < processData.length - 1) {
            currentProcessStep++;
            syncProcessTabs();
            updateProcess();
        }
    });
}

updateZoomContent();
syncProcessTabs();
