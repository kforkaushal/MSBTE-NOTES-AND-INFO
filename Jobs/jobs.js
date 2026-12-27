// --- Jobs & Summer 2027 Official Roles Portal Logic ---

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById("jobsGrid");
    const noResults = document.getElementById("noResults");
    const searchInput = document.getElementById("searchInput");
    const typeFilter = document.getElementById("typeFilter");
    const categoryFilter = document.getElementById("categoryFilter");
    const regionFilter = document.getElementById("regionFilter");
    const sortFilter = document.getElementById("sortFilter");
    const perPageSelect = document.getElementById("perPageSelect");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    const clearAllFiltersBtn = document.getElementById("clearAllFiltersBtn");
    const noResultsResetBtn = document.getElementById("noResultsResetBtn");
    const paginationContainer = document.getElementById("paginationContainer");
    const paginationSummary = document.getElementById("paginationSummary");
    const paginationControls = document.getElementById("paginationControls");
    const listingSection = document.getElementById("jobsListingSection");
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
    let jobsPerPage = perPageSelect ? parseInt(perPageSelect.value, 10) || 12 : 12;
    let currentPage = 1;
    let searchTimer = null;
    let bookmarkedJobs = {};

    // Read initial ?page= and ?q= cleanly if provided
    try {
        const initParams = new URLSearchParams(window.location.search);
        const initQ = initParams.get('q');
        const initP = parseInt(initParams.get('page'), 10);
        if (initQ && searchInput) searchInput.value = initQ;
        if (!isNaN(initP) && initP > 0) currentPage = initP;
    } catch (e) { }

    function escHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function buildSearchIndex(list) {
        const indiaRegex = /\b(?:india|maharashtra|pune|mumbai|bengaluru|bangalore|hyderabad|chennai|noida|gurgaon|delhi|pan india)\b/i;
        for (let i = 0; i < list.length; i++) {
            const j = list[i];
            const loc = j.location || '';
            const deadlineMs = Date.parse(j.deadline);
            const postedMs = Date.parse(j.posted);
            j._searchText = [
                j.title, j.company, j.location, j.category, j.type,
                Array.isArray(j.tags) ? j.tags.join(' ') : ''
            ].join(' ').toLowerCase();
            j._isIndia = indiaRegex.test(loc);
            j._isRemote = loc.toLowerCase().indexOf('remote') !== -1;
            j._isCurated = !String(j.id || '').startsWith('s27-');
            j._postedTs = isNaN(postedMs) ? 0 : postedMs;
            j._deadlineTs = isNaN(deadlineMs) ? Number.MAX_SAFE_INTEGER : deadlineMs;
        }
        return list;
    }

    function smoothScrollToResults() {
        const target = listingSection || grid;
        if (!target) return;
        const headerOffset = 84;
        const y = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }

    function syncUrlState() {
        try {
            const params = new URLSearchParams(window.location.search);
            const q = searchInput ? searchInput.value.trim() : '';
            if (q) params.set('q', q); else params.delete('q');
            if (currentPage > 1) params.set('page', String(currentPage)); else params.delete('page');
            const qs = params.toString();
            const nextUrl = window.location.pathname + (qs ? '?' + qs : '') + window.location.hash;
            window.history.replaceState(null, '', nextUrl);
        } catch (e) { }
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
            allJobs = buildSearchIndex([...curated, ...s27]);
            loadBookmarkedJobs();
            applyFilters(true);
        } catch (error) {
            console.error("Could not fetch jobs:", error);
            if (grid) {
                grid.innerHTML = `<p class="text-red-500 col-span-full text-center">Failed to load jobs. Please try again later.</p>`;
            }
        }
    }

    function getPageItems(totalPages, page) {
        const isSmall = window.innerWidth < 640;
        const delta = isSmall ? 1 : 2;
        const pages = [];
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= page - delta && i <= page + delta)) {
                pages.push(i);
            } else if (pages[pages.length - 1] !== '...') {
                pages.push('...');
            }
        }
        return pages;
    }

    function renderPagination(totalItems, totalPages, startIdx, endIdx) {
        if (!paginationContainer || !paginationControls) return;
        if (totalItems === 0 || totalPages <= 1) {
            paginationContainer.classList.add('hidden');
            paginationControls.innerHTML = '';
            return;
        }

        paginationContainer.classList.remove('hidden');
        if (paginationSummary) {
            paginationSummary.textContent = `Page ${currentPage} of ${totalPages} \u2022 Showing ${startIdx + 1}\u2013${endIdx} of ${totalItems} roles`;
        }

        const frag = document.createDocumentFragment();
        const mkBtn = (label, targetPage, isActive, isDisabled, ariaLabel) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = label;
            if (ariaLabel) btn.setAttribute('aria-label', ariaLabel);
            btn.className = isActive
                ? 'px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-blue-600 text-white shadow-sm mr-1 mb-1'
                : isDisabled
                    ? 'px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-gray-100 text-gray-400 cursor-not-allowed mr-1 mb-1'
                    : 'px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-white border border-gray-300 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition mr-1 mb-1';
            if (isDisabled) btn.disabled = true;
            if (!isDisabled && !isActive && targetPage !== null) {
                btn.addEventListener('click', () => goToPage(targetPage));
            }
            return btn;
        };

        frag.appendChild(mkBtn('\u2190 Prev', currentPage - 1, false, currentPage <= 1, 'Previous page'));
        getPageItems(totalPages, currentPage).forEach(item => {
            if (item === '...') {
                const span = document.createElement('span');
                span.textContent = '...';
                span.className = 'px-2 py-1.5 text-xs sm:text-sm text-gray-400 select-none mr-1 mb-1';
                frag.appendChild(span);
            } else {
                frag.appendChild(mkBtn(String(item), item, item === currentPage, false, `Page ${item}`));
            }
        });
        frag.appendChild(mkBtn('Next \u2192', currentPage + 1, false, currentPage >= totalPages, 'Next page'));

        const topBtn = document.createElement('button');
        topBtn.type = 'button';
        topBtn.textContent = '\u2191 Top';
        topBtn.setAttribute('aria-label', 'Scroll back to top of listings');
        topBtn.className = 'px-2.5 py-1.5 rounded-lg text-xs font-medium bg-blue-50 text-blue-700 hover:bg-blue-100 transition ml-1 mb-1';
        topBtn.addEventListener('click', smoothScrollToResults);
        frag.appendChild(topBtn);

        paginationControls.innerHTML = '';
        paginationControls.appendChild(frag);
    }

    function goToPage(page) {
        const totalPages = Math.max(1, Math.ceil(filteredJobs.length / jobsPerPage));
        currentPage = Math.min(Math.max(1, page), totalPages);
        renderJobs();
        syncUrlState();
        smoothScrollToResults();
    }

    // --- Rendering ---
    function renderJobs() {
        if (!grid) return;
        const totalItems = filteredJobs.length;
        const totalPages = Math.max(1, Math.ceil(totalItems / jobsPerPage));
        if (currentPage > totalPages) currentPage = totalPages;

        const startIdx = (currentPage - 1) * jobsPerPage;
        const endIdx = Math.min(startIdx + jobsPerPage, totalItems);
        const jobsToRender = filteredJobs.slice(startIdx, endIdx);

        grid.innerHTML = "";

        if (resultsCount) {
            if (totalItems === 0) {
                resultsCount.textContent = '0 verified opportunities found';
            } else {
                resultsCount.textContent = `Showing ${startIdx + 1}\u2013${endIdx} of ${totalItems} verified opportunities`;
            }
        }

        if (jobsToRender.length === 0) {
            if (noResults) noResults.classList.remove('hidden');
        } else {
            if (noResults) noResults.classList.add('hidden');
            const frag = document.createDocumentFragment();
            for (let i = 0; i < jobsToRender.length; i++) {
                frag.appendChild(createJobCard(jobsToRender[i]));
            }
            grid.appendChild(frag);
        }

        renderPagination(totalItems, totalPages, startIdx, endIdx);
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
        card.className = "job-card p-4 sm:p-6 relative";
        card.innerHTML = `
        <div>
            ${statusHTML}
            <div class="flex justify-between items-start mb-4 pr-12">
                <div class="flex items-center min-w-0">
                    <img src="${escHtml(primaryLogo)}" onload="if(this.naturalWidth<=16){this.src='${fallbackLogo}'}" onerror="this.onerror=null;this.src='${fallbackLogo}'" alt="${escHtml(job.company)} Logo" loading="lazy" class="h-11 w-11 sm:h-12 sm:w-12 object-contain rounded-lg p-1 border border-gray-200 bg-white mr-3 flex-shrink-0">
                    <div class="min-w-0">
                        <h3 class="text-base sm:text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-200 leading-snug break-words"><a href="job-detail.html?id=${encodeURIComponent(job.id)}">${escHtml(job.title)}</a></h3>
                        <p class="text-gray-600 text-sm font-medium truncate">${escHtml(job.company)}</p>
                    </div>
                </div>
            </div>
            <div class="flex items-center text-xs sm:text-sm text-gray-500 flex-wrap mb-3">
                <div class="flex items-center mr-3 sm:mr-4 mb-1.5 min-w-0 max-w-full">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1 flex-shrink-0 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
                    </svg>
                    <span class="truncate" title="${escHtml(job.location)}">${escHtml(job.location)}</span>
                </div>
                <div class="flex items-center mr-3 sm:mr-4 mb-1.5">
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
                class="flex-1 bg-gray-100 text-gray-700 px-2.5 sm:px-3 py-2.5 rounded-lg font-semibold text-center hover:bg-gray-200 transition duration-300 text-xs sm:text-sm mr-2 whitespace-nowrap">
                View Details
            </a>
            <a href="./apply-redirect.html?url=${encodeURIComponent(job.url)}" target="_blank"
                class="flex-1 bg-blue-600 text-white px-2.5 sm:px-3 py-2.5 rounded-lg font-semibold text-center hover:bg-blue-700 transition duration-300 text-xs sm:text-sm mr-2 whitespace-nowrap" rel="noopener noreferrer">
                Official Apply &rarr;
            </a>
            <button aria-label="Bookmark job" class="bookmark-btn p-2.5 rounded-lg hover:bg-gray-100 flex-shrink-0 ${isBookmarked(job.id) ? 'text-yellow-500' : 'text-gray-400'}" data-job-id="${escHtml(job.id)}">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            </button>
        </div>
        `;
        return card;
    }

    // --- Filtering & Sorting ---
    function updateFilterUI(hasActiveFilters, hasSearchText) {
        if (clearSearchBtn) clearSearchBtn.classList.toggle('hidden', !hasSearchText);
        if (clearAllFiltersBtn) clearAllFiltersBtn.classList.toggle('hidden', !hasActiveFilters);
    }

    function applyFilters(preservePage) {
        const searchValue = (searchInput ? searchInput.value : '').toLowerCase().trim();
        const tokens = searchValue ? searchValue.split(/\s+/).filter(Boolean) : [];
        const typeValue = typeFilter ? typeFilter.value : '';
        const catValue = categoryFilter ? categoryFilter.value : '';
        const regValue = regionFilter ? regionFilter.value : '';
        const sortValue = sortFilter ? sortFilter.value : 'default';

        updateFilterUI(Boolean(searchValue || typeValue || catValue || regValue), Boolean(searchValue));

        filteredJobs = allJobs.filter(job => {
            if (typeValue && job.type !== typeValue) return false;
            if (catValue && (catValue === 'India & Diploma' ? !job._isCurated : job.category !== catValue)) return false;
            if (regValue === 'India' && !job._isIndia) return false;
            if (regValue === 'Remote' && !job._isRemote) return false;
            if (tokens.length > 0) {
                for (let i = 0; i < tokens.length; i++) {
                    if (job._searchText.indexOf(tokens[i]) === -1) return false;
                }
            }
            return true;
        });

        if (sortValue === 'latest') {
            filteredJobs.sort((a, b) => b._postedTs - a._postedTs);
        } else if (sortValue === 'deadline') {
            filteredJobs.sort((a, b) => a._deadlineTs - b._deadlineTs);
        }

        if (!preservePage) currentPage = 1;
        renderJobs();
        syncUrlState();
    }

    function resetAllFilters() {
        if (searchInput) searchInput.value = '';
        if (typeFilter) typeFilter.value = '';
        if (categoryFilter) categoryFilter.value = '';
        if (regionFilter) regionFilter.value = '';
        if (sortFilter) sortFilter.value = 'default';
        applyFilters(false);
    }

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            if (clearSearchBtn) clearSearchBtn.classList.toggle('hidden', !searchInput.value.trim());
            clearTimeout(searchTimer);
            searchTimer = setTimeout(() => applyFilters(false), 180);
        });
        searchInput.addEventListener("keydown", (e) => {
            if (e.key === 'Enter') {
                clearTimeout(searchTimer);
                applyFilters(false);
            } else if (e.key === 'Escape' && searchInput.value) {
                searchInput.value = '';
                clearTimeout(searchTimer);
                applyFilters(false);
            }
        });
    }
    if (clearSearchBtn && searchInput) {
        clearSearchBtn.addEventListener('click', () => {
            searchInput.value = '';
            clearTimeout(searchTimer);
            applyFilters(false);
            searchInput.focus();
        });
    }
    if (clearAllFiltersBtn) clearAllFiltersBtn.addEventListener('click', resetAllFilters);
    if (noResultsResetBtn) noResultsResetBtn.addEventListener('click', resetAllFilters);
    if (typeFilter) typeFilter.addEventListener("change", () => applyFilters(false));
    if (categoryFilter) categoryFilter.addEventListener("change", () => applyFilters(false));
    if (regionFilter) regionFilter.addEventListener("change", () => applyFilters(false));
    if (sortFilter) sortFilter.addEventListener("change", () => applyFilters(false));
    if (perPageSelect) {
        perPageSelect.addEventListener("change", () => {
            jobsPerPage = parseInt(perPageSelect.value, 10) || 12;
            currentPage = 1;
            renderJobs();
            syncUrlState();
            smoothScrollToResults();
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
