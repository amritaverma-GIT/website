// ----- Mobile menu button -----
const menubutton = document.getElementById("menubutton");
const navlinks = document.getElementById("navlinks");

if (menubutton !== null) {
    menubutton.addEventListener("click", function () {
        navlinks.classList.toggle("open");
    });
}

// ----- Product names and prices -----
const products = [
    // Rings
    { category: "rings", image: "ring1.jpg", name: "Royal Teardrop Ring", price: "290" },
    { category: "rings", image: "ring2.jpg", name: "Eternal Heart Ring", price: "149" },
    { category: "rings", image: "ring3.jpg", name: "Golden Orbit Ring", price: "189" },
    { category: "rings", image: "ring4.jpg", name: "Sculpted Elegance Ring", price: "225" },
    { category: "rings", image: "ring5.jpg", name: "Golden Textured Ring", price: "130" },
    { category: "rings", image: "ring6.jpg", name: "Entwined Oval Ring", price: "240" },
    { category: "rings", image: "ring7.jpg", name: "Bow Ring", price: "129" },
    { category: "rings", image: "ring8.jpg", name: "Chevron Ring", price: "240" },
    { category: "rings", image: "ring9.jpg", name: "Solitaire Ring", price: "249" },
    { category: "rings", image: "ring10.jpg", name: "Triple Luxe Ring", price: "139" },

    // Necklaces
    { category: "necklaces", image: "necklace1.jpg", name: "Pearl Swirl Pendant Necklace", price: "250" },
    { category: "necklaces", image: "necklace2.jpg", name: "Minimalist Waterdrop Necklace", price: "250" },
    { category: "necklaces", image: "necklace3.jpg", name: "Luxe Link Drop Necklace", price: "299" },
    { category: "necklaces", image: "necklace4.jpg", name: "Starlight Dainty Necklace", price: "230" },
    { category: "necklaces", image: "necklace5.jpg", name: "Amour Heart Necklace", price: "299" },
    { category: "necklaces", image: "necklace6.jpg", name: "Dainty Solitaire Necklace", price: "199" },
    { category: "necklaces", image: "necklace7.jpg", name: "Everyday Gold Heart Necklace", price: "289" },
    { category: "necklaces", image: "necklace8.jpg", name: "Minimalist Round Disc Necklace", price: "199" },
    { category: "necklaces", image: "necklace9.jpg", name: "Curved Bar Pendant Necklace", price: "299" },
    { category: "necklaces", image: "necklace10.jpg", name: "Molten Ring Pendant Necklace", price: "249" },

    // Earrings
    { category: "earrings", image: "earring1.jpg", name: "Gold Heart Studs", price: "139" },
    { category: "earrings", image: "earring2.jpg", name: "Textured Gold Blossom Studs", price: "139" },
    { category: "earrings", image: "earring3.jpg", name: "Twisted Gold Hoops", price: "189" },
    { category: "earrings", image: "earring4.jpg", name: "Gold Teardrop Hoops", price: "199" },
    { category: "earrings", image: "earring5.jpg", name: "Silver Double-Band Hoops", price: "199" },
    { category: "earrings", image: "earring6.jpg", name: "White Petal Drop Earrings", price: "189" },
    { category: "earrings", image: "earring7.jpg", name: "Blush Petal Drop Earrings", price: "189" },
    { category: "earrings", image: "earring8.jpg", name: "Pavé Crystal Knot Studs", price: "170" },
    { category: "earrings", image: "earring9.jpg", name: "Lunar Drop Pearls", price: "149" },
    { category: "earrings", image: "earring10.jpg", name: "Classic Pearl Solitaires", price: "149" },

    // Bracelets
    { category: "bracelets", image: "bracelet1.jpg", name: "Layered Gold Wave Cuff Bracelet", price: "199" },
    { category: "bracelets", image: "bracelet2.jpg", name: "Black & White Four-Leaf Clover Bracelet", price: "149" },
    { category: "bracelets", image: "bracelet3.jpg", name: "Gold Crystal Screw Bracelet", price: "299" },
    { category: "bracelets", image: "bracelet4.jpg", name: "Black Clover Roman Bracelet", price: "199" },
    { category: "bracelets", image: "bracelet5.jpg", name: "Four-Leaf Clover Gold Bracelet", price: "149" },
    { category: "bracelets", image: "bracelet6.jpg", name: "Golden Infinity Knot Bracelet", price: "199" },
    { category: "bracelets", image: "bracelet7.jpg", name: "Multi-Wire Gold Cuff", price: "299" },
    { category: "bracelets", image: "bracelet8.jpg", name: "Hammered Gold Cuff", price: "299" },
    { category: "bracelets", image: "bracelet9.jpg", name: "Gold Butterfly Cuff", price: "299" },
    { category: "bracelets", image: "bracelet10.jpg", name: "Crystal Tulip Vine Bracelet", price: "299" }
];

// ----- Create the product cards -----
const productgrid = document.getElementById("productgrid");

if (productgrid !== null) {
    for (const product of products) {
        const card = document.createElement("article");
        card.className = "card product-card";
        card.setAttribute("data-category", product.category);

        card.innerHTML = `
            <img src="images/${product.image}" alt="${product.name}">
            <div class="productinfo">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>
                <a class="button small" href="https://www.instagram.com/thegemstonegallery621/">Enquire on Instagram</a>
            </div>
        `;

        productgrid.appendChild(card);
    }
}

// ----- Gallery filter -----
const filterbar = document.getElementById("filterbar");

if (filterbar !== null) {
    const filterbuttons = document.querySelectorAll(".filterbutton");
    const productcards = document.querySelectorAll(".product-card");

    filterbar.addEventListener("click", function (e) {
        const clicked = e.target;
        const chosen = clicked.getAttribute("data-filter");

        if (chosen === null) {
            return;
        }

        for (const button of filterbuttons) {
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        }
        clicked.classList.add("active");
        clicked.setAttribute("aria-pressed", "true");

        for (const card of productcards) {
            const category = card.getAttribute("data-category");

            if (chosen === "all" || chosen === category) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        }
    });
}
