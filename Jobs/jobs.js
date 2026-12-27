// --- Jobs & Summer 2027 Official Roles Portal Logic ---

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById("jobsGrid");
    const noResults = document.getElementById("noResults");
    const searchInput = document.getElementById("searchInput");
    const typeFilter = document.getElementById("typeFilter");
    const categoryFilter = document.getElementById("categoryFilter");
    const regionFilter = document.getElementById("regionFilter");
    const sortFilter = document.getElementById("sortFilter");
    const loadMoreBtn = document.getElementById("loadMoreBtn");
    const resultsCount = document.getElementById("resultsCount");
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileNav = document.getElementById("mobileNav");

    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('hidden');
        });
    }

    let allJobs = [];
    let filteredJobs = [];
    let jobsPerPage = 12;
    let jobsDisplayed = 0;
    let bookmarkedJobs = {};

    function escHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // --- Fetch Both Curated India Jobs & Official Summer 2027 Roles (non-Simplify) ---
    async function fetchJobs() {
        try {
            const [jobsRes, s27Res] = await Promise.allSettled([
                fetch('./jobs.json'),
                fetch('/data/internships-2027.json')
            ]);

            let curated = [];
            let s27 = [];
            if (jobsRes.status === 'fulfilled' && jobsRes.value.ok) {
                curated = await jobsRes.value.json();
            }
            if (s27Res.status === 'fulfilled' && s27Res.value.ok) {
                s27 = await s27Res.value.json();
            }

            // Combine curated India/Diploma roles first, then 1,755 official Summer 2027 links
            allJobs = [...curated, ...s27];
            loadBookmarkedJobs();
            applyFilters();
        } catch (error) {
            console.error("Could not fetch jobs:", error);
            if (grid) {
                grid.innerHTML = `<p class="text-red-500 col-span-full text-center">Failed to load jobs. Please try again later.</p>`;
            }
        }
    }

    // --- Rendering ---
    function renderJobs() {
        if (!grid) return;
        const jobsToRender = filteredJobs.slice(0, jobsDisplayed);
        grid.innerHTML = "";

        if (resultsCount) {
            resultsCount.textContent = `Showing ${jobsToRender.length} of ${filteredJobs.length} verified opportunities`;
        }

        if (jobsToRender.length === 0) {
            if (noResults) noResults.classList.remove('hidden');
        } else {
            if (noResults) noResults.classList.add('hidden');
        }

        jobsToRender.forEach(job => {
            grid.appendChild(createJobCard(job));
        });

        if (loadMoreBtn) {
            if (jobsDisplayed < filteredJobs.length) {
                loadMoreBtn.classList.remove('hidden');
                const remaining = filteredJobs.length - jobsDisplayed;
                loadMoreBtn.textContent = `Load More (${Math.min(jobsPerPage, remaining)} of ${remaining} remaining)`;
            } else {
                loadMoreBtn.classList.add('hidden');
            }
        }
    }

    function loadBookmarkedJobs() {
        try {
            const storedBookmarks = localStorage.getItem('bookmarkedJobs');
            bookmarkedJobs = storedBookmarks ? JSON.parse(storedBookmarks) : {};
        } catch (e) {
            bookmarkedJobs = {};
        }
    }

    function saveBookmarkedJobs() {
        localStorage.setItem('bookmarkedJobs', JSON.stringify(bookmarkedJobs));
    }

    function isBookmarked(jobId) {
        return !!bookmarkedJobs[jobId];
    }

    const LOGO_DEV_TOKEN = 'pk_Mg3XAPU3QqSkLxHtf5tWww';

    function getLogoUrl(job) {
        const raw = job && job.logo ? String(job.logo) : '';
        if (raw && !raw.includes('google.com/s2/favicons')) return raw;
        const company = (job && job.company ? String(job.company) : 'Job').trim();
        return `https://img.logo.dev/name/${encodeURIComponent(company)}?token=${LOGO_DEV_TOKEN}&size=128&format=png`;
    }

    function getInitialAvatarSvg(name) {
        const letter = escHtml((name || 'J').trim().charAt(0).toUpperCase());
        return `data:image/svg+xml;utf8,` + encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#EFF6FF"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="28" fill="#2563EB">${letter}</text></svg>`
        );
    }

    function formatPostedLabel(job) {
        if (job.age) return `${job.age} (${job.posted})`;
        const diff = Math.floor((new Date() - new Date(job.posted)) / (1000 * 60 * 60 * 24));
        if (isNaN(diff) || diff <= 0) return 'Today';
        if (diff > 60) return 'Active • Open';
        return `${diff} day${diff > 1 ? 's' : ''} ago`;
    }

    function createJobCard(job) {
        const postedText = formatPostedLabel(job);
        const fallbackLogo = getInitialAvatarSvg(job.company);
        const primaryLogo = getLogoUrl(job);

        const tagsHTML = (job.tags || []).slice(0, 4).map(tag =>
            `<span class="inline-block bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full text-xs font-medium mr-1.5 mb-1.5">${escHtml(tag)}</span>`
        ).join("");

        let statusHTML = '';
        if (job.status) {
            const statusColors = {
                'New': 'bg-green-100 text-green-800',
                'Hot': 'bg-red-100 text-red-800',
                'Closing Soon': 'bg-yellow-100 text-yellow-800'
            };
            statusHTML = `<span class="absolute top-0 right-0 mt-2 mr-2 text-xs font-bold px-2.5 py-0.5 rounded-full ${statusColors[job.status] || 'bg-blue-100 text-blue-800'}">${escHtml(job.status)}</span>`;
        }

        const typeBadgeClass = job.type === 'Internship'
            ? 'bg-yellow-100 text-yellow-800'
            : (job.type === 'Apprenticeship' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800');

        const card = document.createElement("div");
        card.className = "job-card p-6 relative";
        card.innerHTML = `
        <div>
            ${statusHTML}
            <div class="flex justify-between items-start mb-4 pr-14">
                <div class="flex items-center">
                    <img src="${escHtml(primaryLogo)}" onload="if(this.naturalWidth<=16){this.src='${fallbackLogo}'}" onerror="this.onerror=null;this.src='${fallbackLogo}'" alt="${escHtml(job.company)} Logo" loading="lazy" class="h-12 w-12 object-contain rounded-lg p-1 border border-gray-200 bg-white mr-3 flex-shrink-0">
                    <div class="min-w-0">
                        <h3 class="text-base sm:text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-200 leading-snug"><a href="job-detail.html?id=${encodeURIComponent(job.id)}">${escHtml(job.title)}</a></h3>
                        <p class="text-gray-600 text-sm font-medium truncate">${escHtml(job.company)}</p>
                    </div>
                </div>
            </div>
            <div class="flex items-center text-xs sm:text-sm text-gray-500 flex-wrap mb-3">
                <div class="flex items-center mr-4 mb-1.5">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 flex-shrink-0 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
                    </svg>
                    <span class="truncate" style="max-width: 14rem;" title="${escHtml(job.location)}">${escHtml(job.location)}</span>
                </div>
                <div class="flex items-center mr-4 mb-1.5">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 flex-shrink-0 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.415L11 9.586V6z" clip-rule="evenodd" />
                    </svg>
                    <span>${escHtml(postedText)}</span>
                </div>
                <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full mb-1.5 ${typeBadgeClass}">${escHtml(job.type)}</span>
            </div>
            <div class="flex flex-wrap mt-3 border-t border-gray-100 pt-3">
                ${tagsHTML}
            </div>
        </div>
        <div class="flex items-center mt-5 pt-2">
            <a href="job-detail.html?id=${encodeURIComponent(job.id)}"
                class="flex-1 bg-gray-100 text-gray-700 px-3 py-2.5 rounded-lg font-semibold text-center hover:bg-gray-200 transition duration-300 text-xs sm:text-sm mr-2">
                View Details
            </a>
            <a href="./apply-redirect.html?url=${encodeURIComponent(job.url)}" target="_blank"
                class="flex-1 bg-blue-600 text-white px-3 py-2.5 rounded-lg font-semibold text-center hover:bg-blue-700 transition duration-300 text-xs sm:text-sm mr-2" rel="noopener noreferrer">
                Official Apply &rarr;
            </a>
            <button aria-label="Bookmark job" class="bookmark-btn p-2.5 rounded-lg hover:bg-gray-100 ${isBookmarked(job.id) ? 'text-yellow-500' : 'text-gray-400'}" data-job-id="${escHtml(job.id)}">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            </button>
        </div>
        `;
        return card;
    }

    // --- Filtering & Sorting ---
    function applyFilters() {
        const searchValue = (searchInput ? searchInput.value : '').toLowerCase().trim();
        const typeValue = typeFilter ? typeFilter.value : '';
        const catValue = categoryFilter ? categoryFilter.value : '';
        const regValue = regionFilter ? regionFilter.value : '';
        const sortValue = sortFilter ? sortFilter.value : 'default';

        filteredJobs = allJobs.filter(job => {
            const matchesSearch = !searchValue ||
                (job.title || '').toLowerCase().includes(searchValue) ||
                (job.company || '').toLowerCase().includes(searchValue) ||
                (job.location || '').toLowerCase().includes(searchValue) ||
                (job.category || '').toLowerCase().includes(searchValue) ||
                (job.tags || []).some(tag => tag.toLowerCase().includes(searchValue));

            const matchesType = !typeValue || job.type === typeValue;
            const matchesCat = !catValue || (catValue === 'India & Diploma' ? !job.id.startsWith('s27-') : job.category === catValue);
            const locLower = (job.location || '').toLowerCase();
            const matchesReg = !regValue ||
                (regValue === 'India' && /india|maharashtra|pune|mumbai|bengaluru|hyderabad|chennai|noida|pan india/i.test(locLower)) ||
                (regValue === 'Remote' && locLower.includes('remote'));

            return matchesSearch && matchesType && matchesCat && matchesReg;
        });

        if (sortValue === 'latest') {
            filteredJobs.sort((a, b) => new Date(b.posted) - new Date(a.posted));
        } else if (sortValue === 'deadline') {
            filteredJobs.sort((a, b) => {
                const ta = Date.parse(a.deadline);
                const tb = Date.parse(b.deadline);
                if (isNaN(ta) && isNaN(tb)) return 0;
                if (isNaN(ta)) return 1;
                if (isNaN(tb)) return -1;
                return ta - tb;
            });
        }

        jobsDisplayed = jobsPerPage;
        renderJobs();
    }

    if (searchInput) searchInput.addEventListener("input", applyFilters);
    if (typeFilter) typeFilter.addEventListener("change", applyFilters);
    if (categoryFilter) categoryFilter.addEventListener("change", applyFilters);
    if (regionFilter) regionFilter.addEventListener("change", applyFilters);
    if (sortFilter) sortFilter.addEventListener("change", applyFilters);

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            jobsDisplayed += jobsPerPage;
            renderJobs();
        });
    }

    if (grid) {
        grid.addEventListener('click', (event) => {
            const bookmarkButton = event.target.closest('.bookmark-btn');
            if (bookmarkButton) {
                const jobId = bookmarkButton.dataset.jobId;
                const job = allJobs.find(j => j.id === jobId);
                if (job) {
                    if (isBookmarked(jobId)) {
                        delete bookmarkedJobs[jobId];
                        bookmarkButton.classList.replace('text-yellow-500', 'text-gray-400');
                    } else {
                        bookmarkedJobs[jobId] = job;
                        bookmarkButton.classList.replace('text-gray-400', 'text-yellow-500');
                    }
                    saveBookmarkedJobs();
                }
            }
        });
    }

    // --- Recently Viewed Logic ---
    function renderRecentlyViewed() {
        const recentlyViewedSection = document.getElementById('recentlyViewedSection');
        const recentlyViewedGrid = document.getElementById('recentlyViewedGrid');
        let recentJobs = [];
        try { recentJobs = JSON.parse(localStorage.getItem('recentlyViewedJobs')) || []; } catch (e) {}

        if (recentJobs.length > 0 && recentlyViewedGrid && recentlyViewedSection) {
            recentlyViewedSection.classList.remove('hidden');
            recentlyViewedGrid.innerHTML = '';
            recentJobs.forEach((job, index) => {
                const card = createRecentJobCard(job);
                recentlyViewedGrid.appendChild(card);
                card.style.animation = `fadeIn 0.5s ease-out ${index * 0.1}s forwards`;
                card.style.opacity = '0';
            });

            const clearBtn = document.getElementById('clearRecentlyViewedBtn');
            if (clearBtn) {
                clearBtn.addEventListener('click', () => {
                    if (confirm("Are you sure you want to clear all recently viewed jobs?")) {
                        localStorage.removeItem('recentlyViewedJobs');
                        recentlyViewedSection.classList.add('hidden');
                        recentlyViewedGrid.innerHTML = '';
                    }
                });
            }
        }
    }

    function createRecentJobCard(job) {
        const card = document.createElement("div");
        const fallbackLogo = getInitialAvatarSvg(job.company);
        const primaryLogo = getLogoUrl(job);
        card.className = "job-card p-5 relative flex flex-col justify-between opacity-0";
        card.innerHTML = `
            <div>
                <div class="flex items-center mb-3">
                    <img src="${escHtml(primaryLogo)}" onload="if(this.naturalWidth<=16){this.src='${fallbackLogo}'}" onerror="this.onerror=null;this.src='${fallbackLogo}'" alt="${escHtml(job.company)} Logo" loading="lazy" class="h-10 w-10 object-contain rounded-md p-1 border bg-white mr-3">
                    <div class="min-w-0">
                        <h4 class="font-semibold text-gray-800 leading-tight truncate"><a href="job-detail.html?id=${encodeURIComponent(job.id)}" class="hover:text-blue-600">${escHtml(job.title)}</a></h4>
                        <p class="text-gray-500 text-sm truncate">${escHtml(job.company)}</p>
                    </div>
                </div>
            </div>
            <a href="job-detail.html?id=${encodeURIComponent(job.id)}" class="mt-4 w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold text-center hover:bg-gray-200 transition text-sm">View Job</a>
        `;
        return card;
    }

    fetchJobs();

    // Infinite scroller
    const scrollers = document.querySelectorAll(".scroller");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        scrollers.forEach((scroller) => {
            scroller.setAttribute("data-animated", true);
            const scrollerInner = scroller.querySelector(".scroller__inner");
            if (!scrollerInner) return;
            const scrollerContent = Array.from(scrollerInner.children);
            scrollerContent.forEach(item => {
                const duplicatedItem = item.cloneNode(true);
                duplicatedItem.setAttribute("aria-hidden", true);
                scrollerInner.appendChild(duplicatedItem);
            });
            scroller.addEventListener('mouseenter', () => { scrollerInner.style.animationPlayState = 'paused'; });
            scroller.addEventListener('mouseleave', () => { scrollerInner.style.animationPlayState = 'running'; });
        });
    }

    renderRecentlyViewed();
});
