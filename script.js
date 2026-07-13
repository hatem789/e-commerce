// 1. Base de données locale des produits
const PRODUITS = [
    {
        id: 1,
        nom: "Casque Audio Sans Fil",
        prix: 89.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        description: "Son haute définition et autonomie de 30 heures."
    },
    {
        id: 2,
        nom: "Montre Connectée Sport",
        prix: 129.50,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description: "Étanche avec suivi cardiaque et GPS intégré."
    },
    {
        id: 3,
        nom: "Gourde Isotherme",
        prix: 24.00,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
        description: "Garde vos boissons au frais pendant 24 heures."
    }
];

// État du panier (vide au départ)
let panier = [];

// 2. Afficher dynamiquement les produits au chargement de la page
document.addEventListener("DOMContentLoaded", () => {
    const productsGrid = document.getElementById("products-grid");
    
    PRODUITS.forEach(produit => {
        const productCard = `
            <div class="product-card">
                <img src="${produit.image}" alt="${produit.nom}" class="product-image">
                <div class="product-info">
                    <h3 class="product-name">${produit.nom}</h3>
                    <p class="product-desc">${produit.description}</p>
                    <div class="product-price-action">
                        <span class="product-price">${produit.prix.toFixed(2)} €</span>
                        <button class="btn-add" onclick="ajouterAuPanier(${produit.id})">
                            Ajouter au panier
                        </button>
                    </div>
                </div>
            </div>
        `;
        productsGrid.innerHTML += productCard;
    });
});

// 3. Ouvrir / Fermer le panier latéral
function toggleCart() {
    document.getElementById("cart-sidebar").classList.toggle("active");
}

// 4. Ajouter un produit au panier
function ajouterAuPanier(id) {
    const produitSelectionne = PRODUITS.find(p => p.id === id);
    const itemExiste = panier.find(item => item.id === id);

    if (itemExiste) {
        itemExiste.quantite += 1;
    } else {
        panier.push({ ...produitSelectionne, quantite: 1 });
    }

    mettreAJourPanierHTML();
}

// 5. Mettre à jour l'interface du panier
function mettreAJourPanierHTML() {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    // Compteur d'icône
    const totalArticles = panier.reduce((total, item) => total + item.quantite, 0);
    cartCount.textContent = totalArticles;

    if (panier.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-message">Votre panier est vide.</p>';
        cartTotal.textContent = "0.00";
        return;
    }

    // Générer les lignes du panier
    cartItemsContainer.innerHTML = "";
    let totalPrix = 0;

    panier.forEach(item => {
        totalPrix += item.prix * item.quantite;
        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-details">
                    <h4>${item.nom}</h4>
                    <p>${item.prix.toFixed(2)} € x ${item.quantite}</p>
                </div>
                <button class="btn-remove" onclick="retirerDuPanier(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });

    cartTotal.textContent = totalPrix.toFixed(2);
}

// 6. Supprimer un produit du panier
function retirerDuPanier(id) {
    panier = panier.filter(item => item.id !== id);
    mettreAJourPanierHTML();
}

// 7. Simuler la commande
function checkout() {
    if (panier.length === 0) {
        alert("Votre panier est vide !");
        return;
    }
    alert("Félicitations ! Votre commande a été simulée avec succès.");
    panier = [];
    mettreAJourPanierHTML();
    toggleCart();
}
