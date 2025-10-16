 // App Data
        let appData = {
            categories: [
                { id: 1, name: "Painting", icon: "paint-roller" },
                { id: 2, name: "AC", icon: "snowflake" },
                { id: 3, name: "Flooring", icon: "square" },
                { id: 4, name: "Construction", icon: "hammer" },
                { id: 5, name: "Repairs", icon: "tools" },
                { id: 6, name: "Decoration", icon: "couch" }
            ],
            buildingMaterials: [
                // Painting Materials
                {
                    id: 1,
                    title: "Interior Paint",
                    description: "High-quality interior paint for walls and ceilings.",
                    price: 45,
                    rating: 4.8,
                    reviews: 120,
                    image:"/img/p1.jpg",
                    category: "Painting"
                },
                {
                    id: 2,
                    title: "Exterior Paint",
                    description: "Durable exterior paint resistant to weather conditions.",
                    price: 55,
                    rating: 4.6,
                    reviews: 95,
                    image: "/img/p2.jpg",
                    category: "Painting"
                },
                {
                    id: 3,
                    title: "Paint Brushes Set",
                    description: "Professional set of paint brushes for various applications.",
                    price: 25,
                    rating: 4.4,
                    reviews: 80,
                    image: "/img/p3.jpg",
                    category: "Painting"
                },
                {
                    id: 4,
                    title: "Paint Rollers",
                    description: "High-quality rollers for smooth paint application.",
                    price: 15,
                    rating: 4.3,
                    reviews: 65,
                    image: "/img/p5.jpg",
                    category: "Painting"
                },
                {
                    id: 5,
                    title: "Primer",
                    description: "Surface primer for better paint adhesion.",
                    price: 30,
                    rating: 4.5,
                    reviews: 70,
                    image: "/img/p4.jpg",
                    category: "Painting"
                },
                {
                    id: 6,
                    title: "Spray Paint",
                    description: "Aerosol spray paint for quick and even coverage.",
                    price: 12,
                    rating: 4.2,
                    reviews: 55,
                    image:"/img/p6.jpg",
                    category: "Painting"
                },
                
                // AC Materials
                {
                    id: 7,
                    title: "Split AC Unit",
                    description: "Energy-efficient split air conditioning unit.",
                    price: 800,
                    rating: 4.7,
                    reviews: 150,
                    image: "/img/ac6.jpg",
                    category: "AC"
                },
                {
                    id: 8,
                    title: "Window AC Unit",
                    description: "Compact window air conditioner for small spaces.",
                    price: 400,
                    rating: 4.3,
                    reviews: 90,
                    image: "/img/ac5.jpg",
                    category: "AC"
                },
                {
                    id: 9,
                    title: "AC Filters",
                    description: "Replacement filters for air conditioning systems.",
                    price: 20,
                    rating: 4.1,
                    reviews: 75,
                    image: "/img/ac3.jpg",
                    category: "AC"
                },
                {
                    id: 10,
                    title: "AC Installation Kit",
                    description: "Complete kit for AC unit installation.",
                    price: 50,
                    rating: 4.4,
                    reviews: 60,
                    image: "/img/ac4.jpg",
                    category: "AC"
                },
                {
                    id: 11,
                    title: "Thermostat",
                    description: "Programmable thermostat for temperature control.",
                    price: 75,
                    rating: 4.6,
                    reviews: 110,
                    image: "/img/ac2.jpg",
                    category: "AC"
                },
                {
                    id: 12,
                    title: "AC Cover",
                    description: "Protective cover for outdoor AC units.",
                    price: 35,
                    rating: 4.0,
                    reviews: 45,
                    image:"/img/ac1.jpg",
                    category: "AC"
                },
                
                // Flooring Materials
                {
                    id: 13,
                    title: "Hardwood Flooring",
                    description: "Premium hardwood flooring for elegant interiors.",
                    price: 120,
                    rating: 4.9,
                    reviews: 180,
                    image: "/img/f1.jpg",
                    category: "Flooring"
                },
                {
                    id: 14,
                    title: "Laminate Flooring",
                    description: "Durable laminate flooring with wood-like appearance.",
                    price: 60,
                    rating: 4.5,
                    reviews: 130,
                    image: "/img/f2.jpg",
                    category: "Flooring"
                },
                {
                    id: 15,
                    title: "Ceramic Tiles",
                    description: "High-quality ceramic tiles for floors and walls.",
                    price: 40,
                    rating: 4.7,
                    reviews: 160,
                    image:"/img/f3.jpg",
                    category: "Flooring"
                },
                {
                    id: 16,
                    title: "Vinyl Flooring",
                    description: "Water-resistant vinyl flooring for kitchens and bathrooms.",
                    price: 35,
                    rating: 4.4,
                    reviews: 95,
                    image: "/img/f4.jpg",
                    category: "Flooring"
                },
                {
                    id: 17,
                    title: "Carpet Tiles",
                    description: "Modular carpet tiles for easy installation and replacement.",
                    price: 25,
                    rating: 4.2,
                    reviews: 80,
                    image:"/img/f5.jpg",
                    category: "Flooring"
                },
                {
                    id: 18,
                    title: "Underlayment",
                    description: "Foam underlayment for sound and thermal insulation.",
                    price: 20,
                    rating: 4.3,
                    reviews: 70,
                    image:"/img/c8.jpg",
                    category: "Flooring"
                },
                
                // Construction Materials
                {
                    id: 19,
                    title: "Portland Cement",
                    description: "High-quality cement for construction and masonry work.",
                    price: 25,
                    rating: 4.8,
                    reviews: 150,
                    image: "/img/c1.jpg",
                    category: "Construction"
                },
                {
                    id: 20,
                    title: "Steel Rebars",
                    description: "Durable steel rebars for reinforced concrete structures.",
                    price: 50,
                    rating: 4.5,
                    reviews: 95,
                    image: "/img/c2.jpg",
                    category: "Construction"
                },
                {
                    id: 21,
                    title: "Concrete Blocks",
                    description: "Standard concrete blocks for building walls and structures.",
                    price: 15,
                    rating: 4.3,
                    reviews: 80,
                    image: "/img/c3.jpg",
                    category: "Construction"
                },
                {
                    id: 22,
                    title: "Sand",
                    description: "High-quality sand for construction and masonry.",
                    price: 10,
                    rating: 4.2,
                    reviews: 70,
                    image: "/img/c4.jpg",
                    category: "Construction"
                },
                {
                    id: 23,
                    title: "Gravel",
                    description: "Durable gravel for concrete and landscaping.",
                    price: 12,
                    rating: 4.4,
                    reviews: 65,
                    image:"/img/c5.jpg",
                    category: "Construction"
                },
                {
                    id: 24,
                    title: "Bricks",
                    description: "High-quality bricks for building durable structures.",
                    price: 20,
                    rating: 4.5,
                    reviews: 100,
                    image: "/img/c6.jpg",
                    category: "Construction"
                },
                
                // Repairs Materials
                {
                    id: 25,
                    title: "Tool Kit",
                    description: "Comprehensive tool kit for various repair tasks.",
                    price: 80,
                    rating: 4.6,
                    reviews: 120,
                    image: "/img/r1.jpg",
                    category: "Repairs"
                },
                {
                    id: 26,
                    title: "Plumbing Supplies",
                    description: "Essential plumbing supplies for repairs and installations.",
                    price: 45,
                    rating: 4.4,
                    reviews: 85,
                    image: "/img/r2.jpg",
                    category: "Repairs"
                },
                {
                    id: 27,
                    title: "Electrical Wiring",
                    description: "Safe and durable electrical wiring for home repairs.",
                    price: 30,
                    rating: 4.7,
                    reviews: 110,
                    image:"/img/r3.jpg",
                    category: "Repairs"
                },
                {
                    id: 28,
                    title: "Adhesives & Sealants",
                    description: "Strong adhesives and sealants for various repair applications.",
                    price: 15,
                    rating: 4.3,
                    reviews: 75,
                    image:"/img/r5.jpg",
                    category: "Repairs"
                },
                {
                    id: 29,
                    title: "Hardware Set",
                    description: "Assorted hardware set with screws, nails, and fasteners.",
                    price: 25,
                    rating: 4.2,
                    reviews: 60,
                    image: "/img/r4.jpg",
                    category: "Repairs"
                },
                {
                    id: 30,
                    title: "Safety Equipment",
                    description: "Essential safety equipment for repair work.",
                    price: 40,
                    rating: 4.5,
                    reviews: 90,
                    image: "/img/r6.jpg",
                    category: "Repairs"
                },
                
                // Decoration Materials
                {
                    id: 31,
                    title: "Wall Art",
                    description: "Elegant wall art pieces to enhance your interior.",
                    price: 65,
                    rating: 4.8,
                    reviews: 140,
                    image:"/img/d1.jpg",
                    category: "Decoration"
                },
                {
                    id: 32,
                    title: "Decorative Lighting",
                    description: "Stylish lighting fixtures for ambient illumination.",
                    price: 85,
                    rating: 4.6,
                    reviews: 115,
                    image: "/img/d2.jpg",
                    category: "Decoration"
                },
                {
                    id: 33,
                    title: "Curtains & Drapes",
                    description: "Beautiful curtains and drapes for window treatments.",
                    price: 45,
                    rating: 4.4,
                    reviews: 95,
                    image:"/img/d3.jpg",
                    category: "Decoration"
                },
                {
                    id: 34,
                    title: "Decorative Pillows",
                    description: "Comfortable and stylish decorative pillows.",
                    price: 25,
                    rating: 4.3,
                    reviews: 80,
                    image: "/img/d4.jpg",
                    category: "Decoration"
                },
                {
                    id: 35,
                    title: "Vases & Planters",
                    description: "Elegant vases and planters for floral arrangements.",
                    price: 35,
                    rating: 4.5,
                    reviews: 70,
                    image: "/img/d5.jpg",
                    category: "Decoration"
                },
                {
                    id: 36,
                    title: "Mirrors",
                    description: "Decorative mirrors to enhance space and light.",
                    price: 75,
                    rating: 4.7,
                    reviews: 125,
                    image: "/img/d6.jpg",
                    category: "Decoration"
                }
            ]
        };

        let currentUser = null;
        let currentMaterialId = null;
        let activeCategory = "Painting";

        // Initialize the app
        function initApp() {
            renderCategoryTabs();
            renderAllSliders();
            setActiveCategory(activeCategory);
        }

        // Render category tabs
        function renderCategoryTabs() {
            const categoryTabs = document.getElementById('categoryTabs');
            let tabsHTML = '';

            appData.categories.forEach(category => {
                tabsHTML += `
                    <button class="category-tab ${category.name === activeCategory ? 'active' : ''}" 
                            onclick="setActiveCategory('${category.name}')">
                        ${category.name}
                    </button>
                `;
            });

            categoryTabs.innerHTML = tabsHTML;
        }

        // Render all sliders
        function renderAllSliders() {
            const buildingMaterialsContainer = document.getElementById('BuildingMaterials');
            let slidersHTML = '';

            appData.categories.forEach(category => {
                const categoryMaterials = appData.buildingMaterials.filter(material => material.category === category.name);
                
                slidersHTML += `
                    <section class="slider-section ${category.name === activeCategory ? 'active' : ''}" id="slider-${category.name}">
                        <div class="container">
                            <h2 class="section-title">${category.name} Materials</h2>
                            <div class="slider-wrap">
                                <div class="viewport">
                                    <div class="track" id="track-${category.name}">
                                        <!-- Materials will be added dynamically -->
                                    </div>
                                </div>
                                <button class="arrow arrow-left" id="prev-${category.name}">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="15 18 9 12 15 6"></polyline>
                                    </svg>
                                </button>
                                <button class="arrow arrow-right" id="next-${category.name}">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="9 18 15 12 9 6"></polyline>
                                    </svg>
                                </button>
                                <div class="dots" id="dots-${category.name}"></div>
                            </div>
                        </div>
                    </section>
                `;
            });

            buildingMaterialsContainer.innerHTML = slidersHTML;

            // Initialize sliders for each category
            appData.categories.forEach(category => {
                initSlider(category.name);
            });
        }

        // Initialize slider for a specific category
        function initSlider(categoryName) {
            const track = document.getElementById(`track-${categoryName}`);
            const dotsEl = document.getElementById(`dots-${categoryName}`);
            const categoryMaterials = appData.buildingMaterials.filter(material => material.category === categoryName);
            
            let materialsHTML = '';

            categoryMaterials.forEach(material => {
                materialsHTML += `
                    <div class="slide">
                        <img src="${material.image}" alt="${material.title}" onerror="this.src='https://via.placeholder.com/300x200?text=Material+Image'">
                        <div class="caption">
                            <h3>${material.title}</h3>
                            <p>${material.description}</p>
                            <button class="btn btn-details" onclick="showMaterialDetails(${material.id})">
                                <i class="fas fa-info-circle"></i> Learn More
                            </button>
                        </div>
                    </div>
                `;
            });

            track.innerHTML = materialsHTML;

            const slides = Array.from(track.children);
            const prev = document.getElementById(`prev-${categoryName}`);
            const next = document.getElementById(`next-${categoryName}`);
            let index = 0;
            const visible = 4;

            const pages = Math.max(1, Math.ceil(slides.length - visible + 1));
            dotsEl.innerHTML = '';
            for (let i = 0; i < pages; i++) {
                const d = document.createElement('button');
                d.className = 'dot';
                d.dataset.page = i;
                d.addEventListener('click', () => { goTo(i); });
                dotsEl.appendChild(d);
            }

            const dots = Array.from(dotsEl.children);

            function update() {
                if (slides.length === 0) return;
                
                const slideWidth = slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gap'));
                const offset = index * slideWidth;
                track.style.transform = `translateX(-${offset}px)`;
                dots.forEach(d => d.classList.remove('active'));
                if (dots[index]) dots[index].classList.add('active');
            }

            function goTo(i) {
                index = i;
                clampIndex();
                update();
            }

            function clampIndex() {
                if (index < 0) index = 0;
                if (index > slides.length - visible) index = Math.max(0, slides.length - visible);
            }

            prev.addEventListener('click', () => {
                index -= 1;
                clampIndex();
                update();
            });

            next.addEventListener('click', () => {
                index += 1;
                clampIndex();
                update();
            });

            window.addEventListener('resize', update);

            update();
        }

        // Set active category
        function setActiveCategory(categoryName) {
            activeCategory = categoryName;
            
            // Update tabs
            const tabs = document.querySelectorAll('.category-tab');
            tabs.forEach(tab => {
                if (tab.textContent === categoryName) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });
            
            // Update sliders visibility
            const sliders = document.querySelectorAll('.slider-section');
            sliders.forEach(slider => {
                if (slider.id === `slider-${categoryName}`) {
                    slider.classList.add('active');
                } else {
                    slider.classList.remove('active');
                }
            });
        }

        // Render rating stars
        function renderRatingStars(rating) {
            let starsHTML = '';
            const fullStars = Math.floor(rating);
            const halfStar = rating % 1 >= 0.5;
            
            for (let i = 0; i < fullStars; i++) {
                starsHTML += '<i class="fas fa-star"></i>';
            }
            
            if (halfStar) {
                starsHTML += '<i class="fas fa-star-half-alt"></i>';
            }
            
            const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
            for (let i = 0; i < emptyStars; i++) {
                starsHTML += '<i class="far fa-star"></i>';
            }
            
            return starsHTML;
        }

        // Show material details modal
        function showMaterialDetails(materialId) {
            const material = appData.buildingMaterials.find(m => m.id === materialId);
            if (material) {
                currentMaterialId = materialId;
                document.getElementById('materialModalTitle').textContent = material.title;
                document.getElementById('materialImage').src = material.image;
                document.getElementById('materialTitle').textContent = material.title;
                document.getElementById('materialDescription').textContent = material.description;
                document.getElementById('materialPrice').textContent = `Price: ${material.price} SAR`;
                document.getElementById('materialRating').innerHTML = renderRatingStars(material.rating) + ` (${material.reviews} reviews)`;
                document.getElementById('materialQuantity').value = 1;
                document.getElementById('materialDetailsModal').style.display = 'flex';
            }
        }

        // Close material details modal
        function closeMaterialDetailsModal() {
            document.getElementById('materialDetailsModal').style.display = 'none';
            currentMaterialId = null;
        }

        // Change quantity
        function changeQuantity(change) {
            const input = document.getElementById('materialQuantity');
            let value = parseInt(input.value) + change;
            if (value < 1) value = 1;
            input.value = value;
        }

        // Purchase material
        function purchaseMaterial() {
            if (!currentUser || currentUser.type !== 'user') {
                alert('Please login as a user to purchase materials');
                return;
            }

            const material = appData.buildingMaterials.find(m => m.id === currentMaterialId);
            const quantity = parseInt(document.getElementById('materialQuantity').value);

            if (material && quantity > 0) {
                alert(`Successfully purchased ${quantity} ${material.title}! You will be contacted soon.`);
                closeMaterialDetailsModal();
            }
        }

        // Placeholder functions for modals
        function openLoginModal() {
            alert('Login modal would open here');
        }

        function openRegisterModal() {
            alert('Register modal would open here');
        }

        // Initialize the app when the page loads
        document.addEventListener('DOMContentLoaded', initApp);
