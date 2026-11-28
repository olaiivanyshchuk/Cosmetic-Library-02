
const initialProducts = [
    {
        id: 1,
        name: "Зволожувальний крем",
        description: "Засіб для щоденного догляду за шкірою.",
        symbol: "🧴"
    },
    {
        id: 2,
        name: "Сироватка з ніацинамідом",
        description: "Допомагає підтримувати рівний тон шкіри.",
        symbol: "🧪"
    },
    {
        id: 3,
        name: "Гіалуронова сироватка",
        description: "Засіб для додаткового зволоження.",
        symbol: "💧"
    },
    {
        id: 4,
        name: "Сонцезахисний крем",
        description: "Засіб для щоденного захисту від сонця.",
        symbol: "☀️"
    }
];

let products = [...initialProducts];
let filteredProducts = [...products];
let loadingTimer = null;

const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");
const searchInput = document.getElementById("searchInput");

function validateInput(value) {
    return typeof value === "string" && value.trim().length > 0;
}

function isValidState(state) {
    return ["loading", "content", "empty", "error"].includes(state);
}

function renderProducts() {
    productGrid.replaceChildren();

    filteredProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        const symbol = document.createElement("div");
        symbol.className = "product-symbol";
        symbol.setAttribute("aria-hidden", "true");
        symbol.textContent = product.symbol;

        const title = document.createElement("h3");
        title.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.type = "button";
        deleteButton.textContent = "Видалити";
        deleteButton.setAttribute("aria-label", `Видалити ${product.name}`);

        deleteButton.addEventListener("click", () => {
            products = products.filter(item => item.id !== product.id);
            applySearch();
        });

        card.append(symbol, title, description, deleteButton);
        productGrid.append(card);
    });

    productCount.textContent = `Кількість: ${filteredProducts.length}`;
}

function renderState(stateName) {
    if (!isValidState(stateName)) {
        return;
    }

    clearTimeout(loadingTimer);

    document.querySelectorAll("[data-state]").forEach(section => {
        section.hidden = section.dataset.state !== stateName;
    });

    document.querySelectorAll(".state-button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.target === stateName
        );
    });

    if (stateName === "content") {
        renderProducts();
    }

    if (stateName === "empty") {
        productCount.textContent = "Кількість: 0";
    }
}

function applySearch() {
    const query = searchInput.value.trim().toLowerCase();

    if (!validateInput(searchInput.value)) {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(query)
        );
    }

    renderState(filteredProducts.length > 0 ? "content" : "empty");
}

function resetProducts() {
    products = [...initialProducts];
    searchInput.value = "";
    filteredProducts = [...products];
    renderState("content");
}

function loadProducts() {
    renderState("loading");

    loadingTimer = setTimeout(() => {
        filteredProducts = [...products];
        renderState(filteredProducts.length > 0 ? "content" : "empty");
    }, 1800);
}

document.querySelectorAll(".state-button").forEach(button => {
    button.addEventListener("click", () => {
        const state = button.dataset.target;

        if (state === "loading") {
            loadProducts();
        } else {
            renderState(state);
        }
    });
});

searchInput.addEventListener("input", applySearch);

document.getElementById("resetButton").addEventListener("click", resetProducts);
document.getElementById("emptyResetButton").addEventListener("click", resetProducts);
document.getElementById("retryButton").addEventListener("click", loadProducts);

document.getElementById("themeToggle").addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;
    document.documentElement.dataset.theme =
        currentTheme === "dark" ? "light" : "dark";
});

loadProducts();
