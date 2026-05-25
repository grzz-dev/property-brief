const articles = [
  {
    id: 1,
    category: 'leasing',
    categoryLabel: 'Leasing',
    brand: 'at',
    brandLabel: 'Advise Transact',
    date: '22 May 2026',
    headline: 'Eastern Suburbs Office Market Records Strongest Quarter in Three Years as Tenants Upgrade to Premium Space',
    excerpt: 'Leasing velocity across Sydney\'s eastern corridor has accelerated sharply, with flight-to-quality demand driving face rents to cycle highs and available premium stock to its lowest level since mid-2023.',
    url: 'article.html'
  },
  {
    id: 2,
    category: 'foreign-capital',
    categoryLabel: 'Foreign Capital',
    brand: 'ymp',
    brandLabel: 'Your Medical Property',
    date: '20 May 2026',
    headline: 'Foreign Capital Allocation to Australian Industrial Assets Doubles Year-on-Year',
    excerpt: 'Offshore institutional investors have dramatically increased their exposure to Australian industrial and logistics assets, with total foreign capital deployments doubling compared to the same period last year.',
    url: '#'
  },
  {
    id: 3,
    category: 'interest-rates',
    categoryLabel: 'Interest Rates',
    brand: 'at',
    brandLabel: 'Advise Transact',
    date: '18 May 2026',
    headline: 'Rate Stability Through 2026 Restores Buyer Confidence Across Mid-Market Residential Segment',
    excerpt: 'With two consecutive pauses from the Reserve Bank, transactional confidence has returned to the mid-market residential segment, driving inquiry volumes to levels not seen since early 2024.',
    url: '#'
  },
  {
    id: 4,
    category: 'transport',
    categoryLabel: 'Transport',
    brand: 'wpg',
    brandLabel: 'Wizel Property Group',
    date: '15 May 2026',
    headline: 'Western Sydney Transport Corridor to Unlock an Estimated $2.3 Billion in Latent Development Value',
    excerpt: 'New infrastructure commitments across the Western Sydney transport corridor are projected to catalyse significant uplift in surrounding land values, with industrial and mixed-use sites positioned to benefit most.',
    url: '#'
  },
  {
    id: 5,
    category: 'planning',
    categoryLabel: 'Planning',
    brand: 'wpg',
    brandLabel: 'Wizel Property Group',
    date: '12 May 2026',
    headline: 'State Planning Reform Package to Accelerate Mid-Rise Residential Approvals in Growth Corridors',
    excerpt: 'A sweeping set of planning amendments introduced this month is expected to reduce approval timelines for mid-rise residential developments by up to 40%, with particular impact across designated urban renewal corridors.',
    url: '#'
  },
  {
    id: 6,
    category: 'healthcare',
    categoryLabel: 'Healthcare',
    brand: 'ymp',
    brandLabel: 'Your Medical Property',
    date: '9 May 2026',
    headline: 'Healthcare Real Estate Emerges as Defensive Anchor for Institutional Portfolios Amid Macro Uncertainty',
    excerpt: 'Healthcare and medical precinct assets are attracting significant institutional interest as investors seek defensive yield in a higher-for-longer rate environment, with long WALE structures commanding a meaningful premium.',
    url: '#'
  },
  {
    id: 7,
    category: 'housing',
    categoryLabel: 'Housing',
    brand: 'at',
    brandLabel: 'Advise Transact',
    date: '7 May 2026',
    headline: 'Residential Supply Gap Widens as Elevated Construction Costs Continue to Suppress New Starts',
    excerpt: 'Australia\'s housing undersupply has reached a critical threshold, with new dwelling completions tracking well below the government\'s 1.2 million home target amid persistent cost pressures and labour shortfalls across the construction sector.',
    url: '#'
  },
  {
    id: 8,
    category: 'development',
    categoryLabel: 'Development',
    brand: 'ctl',
    brandLabel: 'Commercial to Lease',
    date: '4 May 2026',
    headline: 'Mixed-Use Development Pipeline Strengthens Across Inner-Ring Suburbs as Appetite for Activation Returns',
    excerpt: 'Developer appetite for mixed-use projects combining ground-floor retail activation with residential and commercial uses has rebounded strongly, with inner-ring suburban sites generating competitive interest from both local and offshore groups.',
    url: '#'
  },
  {
    id: 9,
    category: 'leasing',
    categoryLabel: 'Leasing',
    brand: 'ctl',
    brandLabel: 'Commercial to Lease',
    date: '1 May 2026',
    headline: 'Net Absorption in the Sydney CBD Turns Positive for First Time Since 2022 as Sublease Stock Contracts',
    excerpt: 'Sydney\'s CBD office market has reached an inflection point, recording positive net absorption for the first time in three years as sublease stock is progressively withdrawn and direct vacancy stabilises in prime precincts.',
    url: '#'
  }
];

function getCategoryClass(category) {
  return category;
}

function renderCards(filteredArticles) {
  const grid = document.getElementById('articlesGrid');
  const noResults = document.getElementById('noResults');

  if (filteredArticles.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }

  noResults.style.display = 'none';

  grid.innerHTML = filteredArticles.map(article => `
    <div class="article-card" data-category="${article.category}" data-brand="${article.brand}">
      <div class="card-image">
        <div class="card-placeholder img-placeholder placeholder-${article.category}"></div>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span class="category-tag ${getCategoryClass(article.category)}">${article.categoryLabel}</span>
          <span class="brand-tag">${article.brandLabel}</span>
          <span class="card-date">${article.date}</span>
        </div>
        <h3 class="card-headline">${article.headline}</h3>
        <p class="card-excerpt">${article.excerpt}</p>
        <div class="card-actions">
          <a href="${article.url}" class="card-read">Read Brief →</a>
          <a href="#" class="card-pdf" onclick="return false;">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
              <path d="M3 12h10M8 2v8m0 0L5.5 7.5M8 10l2.5-2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            PDF
          </a>
        </div>
      </div>
    </div>
  `).join('');
}

// Initial render
renderCards(articles);

// Filter logic
let activeCategory = 'all';
let activeBrand = 'all';

function applyFilters() {
  const filtered = articles.filter(a => {
    const matchCat = activeCategory === 'all' || a.category === activeCategory;
    const matchBrand = activeBrand === 'all' || a.brand === activeBrand;
    return matchCat && matchBrand;
  });
  renderCards(filtered);

  // Also toggle featured article visibility
  const featured = document.querySelector('.featured-article');
  if (featured) {
    const featCat = featured.dataset.category;
    const featBrand = featured.dataset.brand;
    const matchCat = activeCategory === 'all' || featCat === activeCategory;
    const matchBrand = activeBrand === 'all' || featBrand === activeBrand;
    featured.style.display = (matchCat && matchBrand) ? 'block' : 'none';
  }
}

// Category pill filters
document.querySelectorAll('.filter-btn[data-filter-type="category"]').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn[data-filter-type="category"]').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    activeCategory = this.dataset.filter;
    applyFilters();
  });
});

// Brand dropdown
document.getElementById('brandSelect').addEventListener('change', function () {
  activeBrand = this.value;
  applyFilters();
});
