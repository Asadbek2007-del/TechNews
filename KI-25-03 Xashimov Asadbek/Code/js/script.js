document.addEventListener('DOMContentLoaded', () => {
    
    const newsCards = document.querySelectorAll('.news-card');
    const categoriesSection = document.querySelector('.categories-section');
    
    if (categoriesSection) {
        const allBtn = document.createElement('div');
        allBtn.className = 'category-box active-cat';
        allBtn.textContent = '🔥 Barchasi';
        allBtn.style.backgroundColor = '#3182ce';
        allBtn.style.color = 'white';
        categoriesSection.prepend(allBtn);
    }

    const allCategoryBtns = document.querySelectorAll('.category-box');

    allCategoryBtns.forEach(box => {
        box.addEventListener('click', (event) => {
            if (box.tagName === 'A') event.preventDefault();
            allCategoryBtns.forEach(b => {
                b.style.backgroundColor = '';
                b.style.color = '';
            });
            box.style.backgroundColor = '#3182ce';
            box.style.color = 'white';

            const selectedText = box.textContent.toLowerCase();

            newsCards.forEach(card => {
                const categoryEl = card.querySelector('.category');
                const cardCategory = categoryEl ? categoryEl.textContent.toLowerCase() : '';
                
                if (selectedText.includes('barchasi')) {
                    card.style.display = 'flex';
                } else if (
                    (selectedText.includes('dasturlash') && cardCategory.includes('dasturlash')) ||
                    (selectedText.includes('smartfonlar') && cardCategory.includes('gadjetlar')) ||
                    (selectedText.includes('intellekt') && cardCategory.includes('intellekt'))
                ) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    const newsletterForm = document.querySelector('.newsletter form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value;

            if (email) {
                alert(`Rahmat! ${email} manzili TechNews yangiliklariga muvaffaqiyatli obuna bo'ldi.`);
                emailInput.value = '';
            }
        });
    }

    const modal = document.createElement('div');
    modal.id = 'newsModal';
    modal.style.cssText = `
        display: none; position: fixed; z-index: 1000; left: 0; top: 0;
        width: 100%; height: 100%; background-color: rgba(0,0,0,0.7);
        align-items: center; justify-content: center; padding: 20px;
    `;
    modal.innerHTML = `
        <div style="background: white; max-width: 600px; width: 100%; padding: 30px; border-radius: 10px; position: relative; box-shadow: 0 5px 15px rgba(0,0,0,0.3);">
            <span id="closeModal" style="position: absolute; right: 20px; top: 15px; font-size: 28px; cursor: pointer; color: #718096;">&times;</span>
            <span id="modalCategory" style="color: #3182ce; font-weight: bold; font-size: 0.8rem; text-transform: uppercase;"></span>
            <h2 id="modalTitle" style="margin: 10px 0 15px 0; color: #1a202c;"></h2>
            <p id="modalBody" style="color: #4a5568; line-height: 1.8; margin-bottom: 20px;"></p>
            <div id="modalMeta" style="font-size: 0.85rem; color: #a0aec0; border-top: 1px solid #edf2f7; padding-top: 10px;"></div>
        </div>
    `;
    document.body.appendChild(modal);

    const closeModal = document.getElementById('closeModal');
    closeModal.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };

    const heroBtn = document.querySelector('.btn-main');
    if (heroBtn) {
        heroBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('modalCategory').textContent = 'KUN MAVZUSI';
            document.getElementById('modalTitle').textContent = document.querySelector('.hero-content h2').textContent;
            document.getElementById('modalBody').textContent = document.querySelector('.hero-content p').textContent + " Mutaxassislarning ta'kidlashicha, ushbu texnologiya yaqin 5 yil ichida sun'iy intellekt va kiberxavfsizlik sohalarini tubdan o'zgartirib yuboradi.";
            document.getElementById('modalMeta').textContent = '📅 Bugun | ✍️ TechNews Tahririyati';
            modal.style.display = 'flex';
        });
    }

    newsCards.forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.querySelector('.category').textContent;
            const title = card.querySelector('h3').textContent;
            const desc = card.querySelector('p').textContent;
            const meta = card.querySelector('.card-meta').textContent;

            document.getElementById('modalCategory').textContent = cat;
            document.getElementById('modalTitle').textContent = title;
            document.getElementById('modalBody').textContent = desc + " Batafsil ma'lumotlar tez orada portalimizning maxsus sonida e'lon qilinadi. Bizni kuzatishda davom eting!";
            document.getElementById('modalMeta').textContent = meta;
            modal.style.display = 'flex';
        });
    });

    const videoCards = document.querySelectorAll('.video-card');
    videoCards.forEach(vCard => {
        vCard.style.cursor = 'pointer';
        vCard.addEventListener('click', () => {
            const thumb = vCard.querySelector('.video-thumb');
            const videoTitle = vCard.querySelector('h4').textContent;
            thumb.style.backgroundColor = '#3182ce';
            thumb.innerHTML = `⏳ Yuklanmoqda: "${videoTitle}"...`;
            
            setTimeout(() => {
                thumb.style.backgroundColor = '#2f855a';
                thumb.innerHTML = '▶ Video ijro etilmoqda (HD)';
            }, 1500);
        });
    });

    const tags = document.querySelectorAll('.tag');
    tags.forEach(tag => {
        tag.addEventListener('click', (e) => {
            e.preventDefault();
            alert(`${tag.textContent} tegi bo'yicha maqolalar qidirilmoqda...`);
        });
    });

    // Tungi rejim: faqat ikonka ko'rsatiladi, matnli yozuv yo'q.
    const navMenu = document.querySelector('.nav-links');
    if (navMenu) {
        const themeLi = document.createElement('li');
        const themeBtn = document.createElement('button');
        themeBtn.type = 'button';
        themeBtn.className = 'theme-btn';
        themeBtn.setAttribute('aria-label', 'Tungi rejimni yoqish yoki o‘chirish');
        themeBtn.textContent = localStorage.getItem('theme') === 'dark' ? '☀️' : '🌙';
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
        }
        themeLi.appendChild(themeBtn);
        navMenu.appendChild(themeLi);
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const dark = document.body.classList.contains('dark-mode');
            themeBtn.textContent = dark ? '☀️' : '🌙';
            themeBtn.setAttribute('aria-label', dark ? 'Yorug‘ rejimga o‘tish' : 'Tungi rejimga o‘tish');
            localStorage.setItem('theme', dark ? 'dark' : 'light');
        });
    }



});
