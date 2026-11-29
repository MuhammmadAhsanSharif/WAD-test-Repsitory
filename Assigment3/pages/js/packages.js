document.addEventListener("DOMContentLoaded", function () {
    
    const packagesData = [
        {
            id: 1,
            name: "Starter Social Plan",
            category: "Social Media",
            price: 150,
            featured: false,
            desc: "Ideal for local businesses getting started with AI content.",
            features: ["12 Custom AI Posts", "AI Page Optimization", "Basic Monthly Report"]
        },
        {
            id: 2,
            name: "Growth Meta Ads",
            category: "Paid Ads",
            price: 350,
            featured: true,
            desc: "Perfect for scaling e-commerce brands with targeted ads.",
            features: ["20 Posts + Reels", "AI Meta Ads Management", "Weekly Analytics"]
        },
        {
            id: 3,
            name: "TikTok Viral Engine",
            category: "Paid Ads",
            price: 280,
            featured: false,
            desc: "Short-form video scripts and AI audience targeting on TikTok.",
            features: ["15 Short Video Edits", "Trend Hook AI Analysis", "Conversion Tracking"]
        },
        {
            id: 4,
            name: "Content Pro Suite",
            category: "Social Media",
            price: 220,
            featured: false,
            desc: "Automated copywriting and multi-platform scheduling.",
            features: ["25 AI Captions & Graphics", "Hashtag Optimization", "Auto-Scheduling"]
        },
        {
            id: 5,
            name: "Enterprise Full Takeover",
            category: "Full Suite",
            price: 650,
            featured: true,
            desc: "Complete AI marketing automation for large brands.",
            features: ["Daily Content Creation", "Meta & TikTok AI Campaigns", "Dedicated Manager"]
        },
        {
            id: 6,
            name: "Local Lead Booster",
            category: "Full Suite",
            price: 190,
            featured: false,
            desc: "Drive local store footfall and verified booking leads.",
            features: ["Geo-Targeted AI Ads", "Google Business Sync", "Lead Form Automation"]
        }
    ];

    let selectedPackages = [];

    const container = document.getElementById("packages-container");
    const searchInput = document.getElementById("search-input");
    const categoryFilter = document.getElementById("category-filter");
    const sortSelect = document.getElementById("sort-select");
    const selectedList = document.getElementById("selected-list");
    const totalSummary = document.getElementById("total-summary");
    const clearPlanBtn = document.getElementById("clear-plan-btn");

    function renderPackages(items) {
        container.innerHTML = "";

        if (items.length === 0) {
            const emptyMsg = document.createElement("p");
            emptyMsg.textContent = "No AI packages matched your search or filter criteria.";
            emptyMsg.style.textAlign = "center";
            emptyMsg.style.gridColumn = "1 / -1";
            emptyMsg.style.color = "#94a3b8";
            container.appendChild(emptyMsg);
            return;
        }

        items.forEach(function (pkg) {
            const article = document.createElement("article");
            article.className = pkg.featured ? "card featured-card" : "card";
            article.dataset.id = pkg.id;

            const badge = document.createElement("span");
            badge.className = "ai-tag";
            badge.textContent = pkg.category;
            badge.style.marginBottom = "10px";

            const title = document.createElement("h3");
            title.textContent = pkg.name;

            const priceHeading = document.createElement("h2");
            priceHeading.textContent = "$" + pkg.price + " ";
            const small = document.createElement("small");
            small.textContent = "/mo";
            priceHeading.appendChild(small);

            const desc = document.createElement("p");
            desc.textContent = pkg.desc;
            desc.style.margin = "10px 0";

            article.appendChild(badge);
            article.appendChild(title);
            article.appendChild(priceHeading);
            article.appendChild(desc);

            pkg.features.forEach(function (feat) {
                const p = document.createElement("p");
                p.textContent = "• " + feat;
                article.appendChild(p);
            });

            const addBtn = document.createElement("button");
            addBtn.type = "button";
            addBtn.className = pkg.featured ? "btn btn-primary add-plan-btn" : "btn btn-secondary add-plan-btn";
            addBtn.textContent = "Add to Plan";
            addBtn.dataset.id = pkg.id;
            addBtn.style.marginTop = "15px";

            article.appendChild(addBtn);
            container.appendChild(article);
        });
    }

    function updateDisplayedPackages() {
        const query = searchInput.value.toLowerCase().trim();
        const selectedCategory = categoryFilter.value;
        const sortBy = sortSelect.value;

        let filtered = packagesData.filter(pkg => {
            const matchesCategory = selectedCategory === "All" || pkg.category === selectedCategory;
            const matchesSearch = pkg.name.toLowerCase().includes(query) || pkg.desc.toLowerCase().includes(query);
            return matchesCategory && matchesSearch;
        });

        if (sortBy === "price-asc") {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortBy === "price-desc") {
            filtered.sort((a, b) => b.price - a.price);
        } else if (sortBy === "name-asc") {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        }

        renderPackages(filtered);
    }
    container.addEventListener("click", function (e) {
        if (e.target.classList.contains("add-plan-btn")) {
            const pkgId = Number(e.target.dataset.id);

            const foundPkg = packagesData.find(item => item.id === pkgId);

            if (foundPkg) {
                selectedPackages.push(foundPkg);
                updateSummary();
            }
        }
    });

    function updateSummary() {
        selectedList.innerHTML = "";

        if (selectedPackages.length === 0) {
            const li = document.createElement("li");
            li.textContent = 'No packages selected yet. Click "Add to Plan" on any package above.';
            selectedList.appendChild(li);
        } else {
            selectedPackages.forEach(function (item) {
                const li = document.createElement("li");
                li.textContent = item.name + " ($" + item.price + "/mo)";
                selectedList.appendChild(li);
            });
        }

        const totalCost = selectedPackages.reduce((sum, item) => sum + item.price, 0);
        totalSummary.textContent = "Total Packages: " + selectedPackages.length + " | Estimated Monthly Cost: $" + totalCost;
    }

    searchInput.addEventListener("input", updateDisplayedPackages);
    categoryFilter.addEventListener("change", updateDisplayedPackages);
    sortSelect.addEventListener("change", updateDisplayedPackages);

    clearPlanBtn.addEventListener("click", function () {
        selectedPackages = [];
        updateSummary();
    });

    renderPackages(packagesData);
});